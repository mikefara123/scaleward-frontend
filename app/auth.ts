import { COOKIE_TOKEN_NAME } from "@constants/auth";
import { routes } from "@constants/routes";
import { CookieStore } from "@lib/cookie-store";
import axios from "@services/axios";
import endpoints from "@services/endpoints";
import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "";
const GOOGLE_CLIENT_SECRET = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_SECRET || "";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Google({
      clientId: GOOGLE_CLIENT_ID,
      clientSecret: GOOGLE_CLIENT_SECRET,
    }),
  ],
  callbacks: {
    async session({ session, token }) {
      if (session.user && token.sub) {
        session.user.id = token.sub;
      }
      return session;
    },
    async signIn({ account }) {
      if (account?.provider === "google") {
        try {
          const response = await axios.post(endpoints.accounts.auth.google, {
            auth_token: account.id_token,
          });

          if (response.status === 200 && response.data?.token) {
            // Store the token in cookies
            CookieStore.set(COOKIE_TOKEN_NAME, response.data.token);
            return true;
          }
        } catch (error) {
          console.error("Google auth error:", error);
          return false;
        }
      }
      return true;
    },
  },
  pages: {
    signIn: routes.auth.login,
  },
});
