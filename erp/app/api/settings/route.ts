import { NextResponse } from 'next/server'
import { getServerAuthSession } from '@/lib/auth'
import { prisma } from '@/lib/db'

export async function GET() {
  const session = await getServerAuthSession()
  if (!session?.user?.companyId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const settings = await prisma.setting.findMany({
    where: { companyId: session.user.companyId as string }
  })

  return NextResponse.json(settings)
}

export async function PUT(request: Request) {
  const session = await getServerAuthSession()
  if (!session?.user?.companyId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const settingsData = await request.json()
  const companyId = session.user.companyId as string

  await Promise.all(
    settingsData.map((item: { key: string; value: string }) =>
      prisma.setting.upsert({
        where: { companyId_key: { companyId, key: item.key } },
        update: { value: item.value },
        create: { companyId, key: item.key, value: item.value }
      })
    )
  )

  const settings = await prisma.setting.findMany({ where: { companyId } })
  return NextResponse.json(settings)
}
