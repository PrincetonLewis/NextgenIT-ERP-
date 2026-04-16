import { NextResponse } from 'next/server'
import { getServerAuthSession } from '@/lib/auth'
import { prisma } from '@/lib/db'

export async function GET() {
  const session = await getServerAuthSession()
  if (!session?.user?.companyId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const users = await prisma.user.findMany({
    where: { companyId: session.user.companyId as string },
    select: {
      id: true,
      fullName: true,
      email: true,
      mobile: true,
      designation: true,
      employeeCode: true,
      status: true,
      lastLogin: true,
      branchId: true,
      departmentId: true,
      roleId: true
    }
  })

  return NextResponse.json(users)
}
