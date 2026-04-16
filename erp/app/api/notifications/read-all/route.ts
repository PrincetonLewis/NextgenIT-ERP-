import { NextResponse } from 'next/server'
import { getServerAuthSession } from '@/lib/auth'
import { prisma } from '@/lib/db'

export async function PATCH() {
  const session = await getServerAuthSession()
  if (!session?.user?.companyId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  await prisma.notification.updateMany({
    where: {
      companyId: session.user.companyId as string,
      isRead: false
    },
    data: { isRead: true }
  })

  return NextResponse.json({ success: true })
}
