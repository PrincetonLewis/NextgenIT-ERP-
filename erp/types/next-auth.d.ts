import { DefaultSession, DefaultUser } from 'next-auth'

declare module 'next-auth' {
  interface Session extends DefaultSession {
    user: DefaultSession['user'] & {
      id: string
      companyId: string
      roleId: string | null
      branchId: string | null
    }
  }

  interface User extends DefaultUser {
    id: string
    companyId: string
    roleId: string | null
    branchId: string | null
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id: string
    companyId: string
    roleId: string
    branchId: string
  }
}
