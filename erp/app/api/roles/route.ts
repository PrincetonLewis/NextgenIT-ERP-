import { NextResponse } from 'next/server'
import { getServerAuthSession } from '@/lib/auth'
import { prisma } from '@/lib/db'

export async function GET() {
  const session = await getServerAuthSession()
  if (!session?.user?.companyId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const roles = await prisma.role.findMany({
    where: { companyId: session.user.companyId as string },
    include: { permissions: { include: { permission: true } } }
  })

  return NextResponse.json(roles)
}
