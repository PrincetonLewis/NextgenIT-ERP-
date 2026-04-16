import { NextResponse } from 'next/server'
import { getServerAuthSession } from '@/lib/auth'
import { prisma } from '@/lib/db'

export async function GET() {
  const session = await getServerAuthSession()
  if (!session?.user?.companyId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const company = await prisma.company.findUnique({
    where: { id: session.user.companyId as string }
  })

  return NextResponse.json(company)
}

export async function PUT(request: Request) {
  const session = await getServerAuthSession()
  if (!session?.user?.companyId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await request.json()
  const company = await prisma.company.update({
    where: { id: session.user.companyId as string },
    data: {
      companyName: body.companyName,
      legalName: body.legalName,
      email: body.email,
      phone: body.phone,
      website: body.website,
      addressLine1: body.addressLine1,
      addressLine2: body.addressLine2,
      city: body.city,
      state: body.state,
      country: body.country,
      pincode: body.pincode,
      defaultCurrency: body.defaultCurrency,
      timezone: body.timezone,
      financialYearStart: body.financialYearStart
    }
  })

  return NextResponse.json(company)
}
