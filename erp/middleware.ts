import { getToken } from 'next-auth/jwt'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET })

  const pathname = request.nextUrl.pathname
  const isApiAuth = pathname.startsWith('/api/auth')
  const isProtectedApi = pathname.startsWith('/api') && !isApiAuth
  const isProtectedPage = pathname.startsWith('/dashboard')

  if (!(isProtectedApi || isProtectedPage)) {
    return NextResponse.next()
  }

  if (!token) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/dashboard/:path*', '/api/:path*']
}
