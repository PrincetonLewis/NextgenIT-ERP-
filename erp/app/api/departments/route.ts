import { NextResponse } from 'next/server'
import { getServerAuthSession } from '@/lib/auth'
import { prisma } from '@/lib/db'

export async function GET() {
  const session = await getServerAuthSession()
  if (!session?.user?.companyId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const departments = await prisma.department.findMany({
    where: { companyId: session.user.companyId as string }
  })

  return NextResponse.json(departments)
}

export async function POST(request: Request) {
  const session = await getServerAuthSession()
  if (!session?.user?.companyId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await request.json()
  const department = await prisma.department.create({
    data: {
      companyId: session.user.companyId as string,
      branchId: body.branchId,
      departmentName: body.departmentName,
      description: body.description,
      status: body.status || 'ACTIVE'
    }
  })

  return NextResponse.json(department)
}
