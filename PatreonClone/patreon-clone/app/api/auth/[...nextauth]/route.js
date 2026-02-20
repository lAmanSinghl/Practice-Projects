import connectDb from '@/db/connectDb';
import User from '@/models/User';
import NextAuth from 'next-auth'
import mongoose from 'mongoose';
import Payment from '@/models/Payment';
// import AppleProvider from 'next-auth/providers/apple'
// import FacebookProvider from 'next-auth/providers/facebook'
// import GoogleProvider from 'next-auth/providers/google'
// import EmailProvider from 'next-auth/providers/email'
import GitHubProvider from "next-auth/providers/github";

export const authoptions = NextAuth({
    providers: [
        // OAuth authentication providers...
        GitHubProvider({
            clientId: process.env.GITHUB_ID,
            clientSecret: process.env.GITHUB_SECRET
        }),
        // AppleProvider({
        //   clientId: process.env.APPLE_ID,
        //   clientSecret: process.env.APPLE_SECRET
        // }),
        // FacebookProvider({
        //   clientId: process.env.FACEBOOK_ID,
        //   clientSecret: process.env.FACEBOOK_SECRET
        // }),
        // GoogleProvider({
        //   clientId: process.env.GOOGLE_ID,
        //   clientSecret: process.env.GOOGLE_SECRET
        // }),
        // // Passwordless / email sign in
        // EmailProvider({
        //   server: process.env.MAIL_SERVER,
        //   from: 'NextAuth.js <no-reply@example.com>'
        // }),
    ],
    callbacks: {
  async signIn({ user, account }) {
    if (account.provider === "github") {
      await connectDb()

      const currentUser = await User.findOne({
        email: user.email,
      })

      if (!currentUser) {
        // safe username generator
        const username =
          user.email?.split("@")[0] ||
          user.name?.replace(/\s+/g, "").toLowerCase() ||
          `user${Date.now()}`

        const newUser = new User({
          email: user.email || `${username}@github.local`,
          username,
          profile: user.image,
        })

        await newUser.save()
      }
    }

    return true
  },

  async session({ session }) {
    await connectDb()

    const dbUser = await User.findOne({
      email: session.user.email,
    }).lean()

    if (dbUser) {
      session.user.name = dbUser.username
      session.user.image = dbUser.profile
    }

    return session
  },
}
})

export { authoptions as GET, authoptions as POST }