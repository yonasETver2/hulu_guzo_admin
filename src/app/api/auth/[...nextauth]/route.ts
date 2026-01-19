import NextAuth from "next-auth";
import type { NextAuthOptions, User } from "next-auth";
import type { JWT } from "next-auth/jwt";
import CredentialsProvider from "next-auth/providers/credentials";
import { query } from "@/lib/db";
import bcrypt from "bcryptjs";
import { CONST } from "@/tools/constants";

const providerID = CONST.transporterID.id;

type DbUser = {
  sign_up_id: number;
  user_name: string;
  email_adress: string;
  user_type: string;
  supportive_id: string | null;
  usr_password: string;
};

interface JwtUser extends User {
  id: string; // NextAuth requires string
  user_type: string;
  supportive_id?: string | null;
}

// Extend JWT and Session types
declare module "next-auth/jwt" {
  interface JWT {
    user?: JwtUser;
  }
}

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

        try {
          // ✅ Remove generic from query
          const results = (await query(
            "CALL checkUserMatch(?, ?, ?)",
            [email, userType, providerID]
          )) as DbUser[][];

          const user = results?.[0]?.[0];
          if (!user) return null;

          const isPasswordMatch = await bcrypt.compare(password, user.usr_password);
          if (!isPasswordMatch) return null;

          return {
            id: String(user.sign_up_id), // ✅ string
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
      if (user && "user_type" in user) token.user = user as JwtUser;
      return token;
    },

    async session({ session, token }: { session: any; token: JWT }) {
      if (token?.user) session.user = token.user as JwtUser;
      return session;
    },
  },

  pages: { signIn: "/pages/login" },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
