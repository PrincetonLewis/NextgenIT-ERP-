import { prisma } from './db'

type NotificationPayload = {
  companyId: string
  userId?: string
  title: string
  message: string
  moduleName?: string
  linkedRecordId?: string
}

export async function createNotification(payload: NotificationPayload) {
  return prisma.notification.create({
    data: {
      companyId: payload.companyId,
      userId: payload.userId,
      title: payload.title,
      message: payload.message,
      moduleName: payload.moduleName,
      linkedRecordId: payload.linkedRecordId
    }
  })
}
