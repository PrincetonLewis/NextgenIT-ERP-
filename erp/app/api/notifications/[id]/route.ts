import { NextResponse } from 'next/server'
import { getServerAuthSession } from '@/lib/auth'
import { prisma } from '@/lib/db'

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  const session = await getServerAuthSession()
  if (!session?.user?.companyId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await request.json()
  const notification = await prisma.notification.update({
    where: {
      id: params.id,
      companyId: session.user.companyId as string
    },
    data: { isRead: body.isRead }
  })

  return NextResponse.json(notification)
}
