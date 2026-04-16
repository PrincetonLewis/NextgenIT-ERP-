import { NextResponse } from 'next/server'
import { getServerAuthSession } from '@/lib/auth'
import { prisma } from '@/lib/db'

export async function POST(request: Request) {
  const session = await getServerAuthSession()
  if (!session?.user?.companyId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await request.json()
  const upload = await prisma.fileUpload.create({
    data: {
      companyId: session.user.companyId as string,
      uploadedBy: session.user.id as string,
      linkedModule: body.linkedModule,
      linkedRecordId: body.linkedRecordId,
      fileName: body.fileName,
      fileUrl: body.fileUrl,
      fileType: body.fileType,
      fileSize: body.fileSize
    }
  })

  return NextResponse.json(upload)
}
