import NextAuth from "next-auth";

import CredentialsProvider from "next-auth/providers/credentials";
import GithubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";

import bcrypt from "bcryptjs";

import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";


const handler = NextAuth({
    session: {strategy: "jwt"},
    providers:[
        GithubProvider({
clientId: process.env.GITHUB_ID,
clientSecret: process.env.GITHUB_SECRET
        }),
        GoogleProvider({
            clientId: process.env.GOOGLE_ID,
            clientSecret: process.env.GOOGLE_SECRET,
        }),
        CredentialsProvider({
            name: "credentials",
            credentials: {
                email: {label: "Email", type:"email"},
                password: {label: "password", type:"password"}
            },
            async authorize(credentials){
                await connectDB()
                const user = await User.findOne({ email: credentials.email });

                if(!user) return null


const isValid = await bcrypt.compare(credentials.password, user.password);
                if(!isValid) return null;

                return{
                    id: user._id.toString(),
                    name: user.name,
                    email: user.email,
                }
            }
        })
    ],
    pages:{
        signIn: "/login"
    },
callbacks: {
 async jwt({token,user}){
    if(user){
        token.id = user.id,
        token.name = user.name,
        token.email = user.email;
    }
    return token
 },
async session({ session, token }) {
      if (token) {
        session.user.id = token.id;
        session.user.name = token.name;
        session.user.email = token.email;
      }
      return session;
    },




},

secret: process.env.NEXTAUTH_SECRET,
})
export { handler as GET, handler as POST };