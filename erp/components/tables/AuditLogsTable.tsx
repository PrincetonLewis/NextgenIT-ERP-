'use client'

import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'

interface AuditLog {
  id: string
  userId?: string
  moduleName: string
  actionType: string
  recordId?: string
  createdAt: string
  user?: { fullName: string }
}

export function AuditLogsTable() {
  const [logs, setLogs] = useState<AuditLog[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchLogs()
  }, [])

  async function fetchLogs() {
    try {
      const response = await fetch('/api/audit-logs')
      if (response.ok) {
        const data = await response.json()
        setLogs(data)
      }
    } catch (error) {
      console.error('Failed to fetch audit logs')
    }
    setLoading(false)
  }

  if (loading) {
    return <div>Loading audit logs...</div>
  }

  return (
    <Card className="p-6">
      <h2 className="text-xl font-semibold mb-6">Audit Logs</h2>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200">
              <th className="text-left py-3 px-4 font-medium">User</th>
              <th className="text-left py-3 px-4 font-medium">Module</th>
              <th className="text-left py-3 px-4 font-medium">Action</th>
              <th className="text-left py-3 px-4 font-medium">Record ID</th>
              <th className="text-left py-3 px-4 font-medium">Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={log.id} className="border-b border-slate-100">
                <td className="py-3 px-4">{log.user?.fullName || 'System'}</td>
                <td className="py-3 px-4">{log.moduleName}</td>
                <td className="py-3 px-4">{log.actionType}</td>
                <td className="py-3 px-4">{log.recordId || '-'}</td>
                <td className="py-3 px-4">{new Date(log.createdAt).toLocaleString()}</td>
              </tr>
            ))}
            {logs.length === 0 && (
              <tr>
                <td colSpan={5} className="py-8 text-center text-slate-500">
                  No audit logs found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
