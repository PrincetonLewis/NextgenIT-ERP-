import { NextResponse } from 'next/server'
import { getServerAuthSession } from '@/lib/auth'
import { prisma } from '@/lib/db'

export async function GET() {
  const session = await getServerAuthSession()
  if (!session?.user?.companyId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const logs = await prisma.auditLog.findMany({
    where: { companyId: session.user.companyId as string },
    orderBy: { createdAt: 'desc' },
    take: 50
  })

  return NextResponse.json(logs)
}
