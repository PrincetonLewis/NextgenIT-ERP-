import { compare } from 'bcryptjs'
import NextAuth, { AuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import { getServerSession } from 'next-auth'
import { prisma } from './db'

export const authOptions: AuthOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60
  },
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials: Record<string, string> | undefined) {
        if (!credentials?.email || !credentials.password) {
          return null
        }

        const user = await prisma.user.findFirst({
          where: { email: credentials.email }
        })

        if (!user || user.status !== 'ACTIVE') {
          return null
        }

        const isValid = await compare(credentials.password, user.passwordHash)
        if (!isValid) {
          return null
        }

        return {
          id: user.id,
          name: user.fullName,
          email: user.email,
          companyId: user.companyId,
          roleId: user.roleId,
          branchId: user.branchId
        }
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }: { token: any; user?: any }) {
      if (user) {
        token.id = user.id
        token.companyId = user.companyId
        token.roleId = user.roleId
        token.branchId = user.branchId
      }
      return token
    },
    async session({ session, token }: { session: any; token: any }) {
      if (session.user) {
        session.user.id = token.id as string
        session.user.companyId = token.companyId as string
        session.user.roleId = token.roleId as string
        session.user.branchId = token.branchId as string
      }
      return session
    }
  }
}

export async function getServerAuthSession() {
  return await getServerSession(authOptions)
}
