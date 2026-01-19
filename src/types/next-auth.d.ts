// types/next-auth.d.ts
import "next-auth";
import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string | number;
      name?: string | null;
      email?: string | null;
      image?: string | null;
    } & DefaultSession["user"]; // keep the default NextAuth properties
  }
}
