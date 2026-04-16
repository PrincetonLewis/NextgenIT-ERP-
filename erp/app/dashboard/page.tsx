import { prisma } from '@/lib/db'
import { getServerAuthSession } from '@/lib/auth'
import { Card } from '@/components/ui/card'

export default async function DashboardPage() {
  const session = await getServerAuthSession()

  if (!session?.user?.companyId) {
    return (
      <div className="rounded-3xl border border-rose-200 bg-rose-50 p-8 text-rose-700">
        <h2 className="text-xl font-semibold">Unauthorized</h2>
        <p className="mt-2 text-sm">Please sign in to access the dashboard.</p>
      </div>
    )
  }

  const companyId = session.user.companyId as string
  const [company, totalUsers, totalBranches, totalDepartments] = await Promise.all([
    prisma.company.findUnique({ where: { id: companyId } }),
    prisma.user.count({ where: { companyId } }),
    prisma.branch.count({ where: { companyId } }),
    prisma.department.count({ where: { companyId } })
  ])

  const recentNotifications: Array<{ id: string; title: string; message: string; createdAt: Date }> = await prisma.notification.findMany({
    where: { companyId },
    orderBy: { createdAt: 'desc' },
    take: 5
  })

  return (
    <div className="space-y-8">
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <Card>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Company</p>
          <p className="mt-4 text-3xl font-semibold text-slate-900">{company?.companyName ?? '—'}</p>
        </Card>
        <Card>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Users</p>
          <p className="mt-4 text-3xl font-semibold text-slate-900">{totalUsers}</p>
        </Card>
        <Card>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Branches</p>
          <p className="mt-4 text-3xl font-semibold text-slate-900">{totalBranches}</p>
        </Card>
        <Card>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Departments</p>
          <p className="mt-4 text-3xl font-semibold text-slate-900">{totalDepartments}</p>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="text-xl font-semibold text-slate-900">Recent notifications</h2>
          <div className="mt-4 space-y-3">
            {recentNotifications.map((notification) => (
              <div key={notification.id} className="flex items-start gap-3 p-3 rounded-lg bg-slate-50">
                <div className="flex-1">
                  <p className="font-medium text-sm text-slate-900">{notification.title}</p>
                  <p className="text-xs text-slate-600 mt-1">{notification.message}</p>
                  <p className="text-xs text-slate-500 mt-1">
                    {new Date(notification.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
            {recentNotifications.length === 0 && (
              <p className="text-sm text-slate-600">No recent notifications.</p>
            )}
          </div>
        </Card>
        <Card>
          <h2 className="text-xl font-semibold text-slate-900">Recent activity</h2>
          <p className="mt-4 text-sm leading-7 text-slate-600">Audit logs and system actions will be visible here as you build the system out.</p>
        </Card>
      </div>
    </div>
  )
}
