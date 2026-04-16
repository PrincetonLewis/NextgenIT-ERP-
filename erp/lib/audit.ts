import { prisma } from './db'

type AuditLogPayload = {
  companyId: string
  userId?: string
  moduleName: string
  actionType: string
  recordId?: string
  oldValue?: unknown
  newValue?: unknown
}

export async function logAudit(payload: AuditLogPayload) {
  return prisma.auditLog.create({
    data: {
      companyId: payload.companyId,
      userId: payload.userId,
      moduleName: payload.moduleName,
      actionType: payload.actionType,
      recordId: payload.recordId,
      oldValueJson: payload.oldValue ? JSON.stringify(payload.oldValue) : null,
      newValueJson: payload.newValue ? JSON.stringify(payload.newValue) : null
    }
  })
}
