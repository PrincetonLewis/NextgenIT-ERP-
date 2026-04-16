import bcrypt from 'bcryptjs'
import { prisma } from '../lib/db'

async function main() {
  const existingCompany = await prisma.company.findFirst()
  if (existingCompany) {
    console.log('Seed already applied. Skipping.')
    return
  }

  const company = await prisma.company.create({
    data: {
      companyName: 'Demo Enterprise',
      legalName: 'Demo Enterprise Private Limited',
      email: 'hello@demoenterprise.com',
      phone: '+1234567890',
      defaultCurrency: 'USD',
      timezone: 'UTC',
      financialYearStart: '2024-04-01'
    }
  })

  const superAdminRole = await prisma.role.create({
    data: {
      companyId: company.id,
      roleName: 'Super Admin',
      description: 'Full access role for system administration',
      isSystemRole: true
    }
  })

  const permissions = [
    { moduleName: 'company', actionName: 'view' },
    { moduleName: 'company', actionName: 'edit' },
    { moduleName: 'branches', actionName: 'view' },
    { moduleName: 'branches', actionName: 'create' },
    { moduleName: 'branches', actionName: 'edit' },
    { moduleName: 'branches', actionName: 'delete' },
    { moduleName: 'departments', actionName: 'view' },
    { moduleName: 'departments', actionName: 'create' },
    { moduleName: 'users', actionName: 'view' },
    { moduleName: 'users', actionName: 'create' },
    { moduleName: 'users', actionName: 'edit' },
    { moduleName: 'roles', actionName: 'view' },
    { moduleName: 'roles', actionName: 'create' },
    { moduleName: 'settings', actionName: 'view' },
    { moduleName: 'settings', actionName: 'edit' },
    { moduleName: 'notifications', actionName: 'view' },
    { moduleName: 'auditlogs', actionName: 'view' }
  ]

  for (const permission of permissions) {
    const perm = await prisma.permission.upsert({
      where: {
        moduleName_actionName: {
          moduleName: permission.moduleName,
          actionName: permission.actionName
        }
      },
      update: {},
      create: permission
    })

    await prisma.rolePermission.create({
      data: {
        roleId: superAdminRole.id,
        permissionId: perm.id,
        scopeType: 'ALL'
      }
    })
  }

  const passwordHash = await bcrypt.hash('SuperAdmin123!', 10)

  await prisma.user.create({
    data: {
      companyId: company.id,
      fullName: 'Super Admin',
      email: 'admin@demoenterprise.com',
      passwordHash,
      designation: 'System Administrator',
      employeeCode: 'ADMIN001',
      roleId: superAdminRole.id,
      status: 'ACTIVE'
    }
  })

  await prisma.setting.createMany({
    data: [
      { companyId: company.id, key: 'invoice_prefix', value: 'INV' },
      { companyId: company.id, key: 'currency', value: 'USD' },
      { companyId: company.id, key: 'timezone', value: 'UTC' }
    ]
  })

  console.log('Seed completed. Company, role, permissions, user, and settings created.')
}

main()
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
