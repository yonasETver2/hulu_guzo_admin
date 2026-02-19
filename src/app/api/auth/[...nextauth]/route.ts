// src/app/api/auth/[...nextauth]/route.ts

import "server-only";

import NextAuth from "next-auth";
import type { NextAuthOptions, User } from "next-auth";
import type { JWT } from "next-auth/jwt";
import CredentialsProvider from "next-auth/providers/credentials";
import { Pool } from "@neondatabase/serverless";
import type { QueryResultRow } from "@neondatabase/serverless";
import bcrypt from "bcryptjs";
import { CONST } from "@/tools/constants";

const providerID = CONST.transporterID.id;

// ✅ Neon Pool (server-only)
const pool = new Pool({
  connectionString: process.env.DATABASE_URL2!,
  ssl: { rejectUnauthorized: false },
});

// ✅ Typed query helper (FIXES YOUR ERROR)
async function query<T extends QueryResultRow = QueryResultRow>(
  sql: string,
  params: any[] = [],
) {
  return pool.query<T>(sql, params);
}

// ✅ Database user type
type DbUser = {
  sign_up_id: number;
  user_name: string;
  email_adress: string;
  user_type: string;
  supportive_id: number | null;
  usr_password: string;
  provider_id: number;
};

// ✅ JWT user type
interface JwtUser extends User {
  id: string;
  user_type: string;
  supportive_id?: number | null;
}

// ✅ Extend JWT
declare module "next-auth/jwt" {
  interface JWT {
    user?: JwtUser;
  }
}

// ✅ Extend Session
declare module "next-auth" {
  interface Session {
    user: JwtUser;
  }
}

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email or Username", type: "text" },
        password: { label: "Password", type: "password" },
        userType: { label: "User Type", type: "text" },
      },

      async authorize(credentials) {
        if (!credentials) return null;

        const { email, password, userType } = credentials;

        if (!email || !password || !userType) return null;

        try {
          const result = await query<DbUser>(
            `SELECT * FROM "checkUserMatch"($1::character varying, $2::character varying, $3::integer)`,
            [email, userType, providerID],
          );

          const user = result.rows[0];
          if (!user) return null;

          // ✅ Compare hashed password
          const isPasswordMatch = await bcrypt.compare(
            password,
            user.usr_password,
          );

          if (!isPasswordMatch) return null;

          return {
            id: String(user.sign_up_id),
            name: user.user_name,
            email: user.email_adress,
            user_type: user.user_type,
            supportive_id: user.supportive_id,
          } as JwtUser;
        } catch (error) {
          console.error("Authorize error:", error);
          return null;
        }
      },
    }),
  ],

  session: { strategy: "jwt" },

  callbacks: {
    async jwt({ token, user }: { token: JWT; user?: User }) {
      if (user && "user_type" in user) {
        token.user = user as JwtUser;
      }
      return token;
    },

    async session({ session, token }: { session: any; token: JWT }) {
      if (token?.user) {
        session.user = token.user as JwtUser;
      }
      return session;
    },
  },

  pages: {
    signIn: "/pages/login",
  },

  debug: process.env.NODE_ENV === "development",
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
