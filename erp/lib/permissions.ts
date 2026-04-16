import { prisma } from './db'

export async function hasPermission(userId: string, moduleName: string, actionName: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: { role: { include: { permissions: { include: { permission: true } } } } }
  })

  if (!user || !user.role) {
    return false
  }

  const permissions = user.role.permissions as Array<{
    permission: {
      moduleName: string
      actionName: string
    }
  }>

  return permissions.some(
    (rolePermission) =>
      rolePermission.permission.moduleName === moduleName &&
      rolePermission.permission.actionName === actionName
  )
}
