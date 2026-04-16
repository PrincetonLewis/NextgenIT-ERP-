import { AuditLogsTable } from '@/components/tables/AuditLogsTable'

export default function AuditLogsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Audit trail</p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-900">Audit Logs</h1>
        </div>
      </div>

      <AuditLogsTable />
    </div>
  )
}
