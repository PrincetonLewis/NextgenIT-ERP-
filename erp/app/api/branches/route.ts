import { NextResponse } from 'next/server'
import { getServerAuthSession } from '@/lib/auth'
import { prisma } from '@/lib/db'

export async function GET() {
  const session = await getServerAuthSession()
  if (!session?.user?.companyId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const branches = await prisma.branch.findMany({
    where: { companyId: session.user.companyId as string }
  })

  return NextResponse.json(branches)
}

export async function POST(request: Request) {
  const session = await getServerAuthSession()
  if (!session?.user?.companyId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await request.json()
  const branch = await prisma.branch.create({
    data: {
      companyId: session.user.companyId as string,
      branchName: body.branchName,
      branchCode: body.branchCode,
      addressLine1: body.addressLine1,
      addressLine2: body.addressLine2,
      city: body.city,
      state: body.state,
      country: body.country,
      pincode: body.pincode,
      managerUserId: body.managerUserId,
      status: body.status || 'ACTIVE'
    }
  })

  return NextResponse.json(branch)
}
