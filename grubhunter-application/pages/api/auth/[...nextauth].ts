import NextAuth from "next-auth";
import GithubProvider from "next-auth/providers/github";
import { createHash } from "crypto";

const createUserId = (base: string) => {
    return createHash("sha256").update(base).digest("hex");
};

export default NextAuth({
    providers: [
        GithubProvider({
            clientId: process.env.GITHUB_CLIENT_ID as string,
            clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
        }),
    ],
    callbacks: {
        async jwt({ token }) {
            if (token?.email && !token.fdlst_private_userId) {
                token.fdlst_private_userId = createUserId(token.email);
            }
            return token;
        },
        async session({ session, token }) {
            if (session?.user?.email && !session.user.fdlst_private_userId) {
                session.user.fdlst_private_userId = token.fdlst_private_userId as string;
            }
            return session;
        }
    }
});