'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Plus } from 'lucide-react'

interface Role {
  id: string
  roleName: string
  description?: string
  isSystemRole: boolean
  createdAt: string
  _count?: { users: number }
}

export function RolesTable() {
  const [roles, setRoles] = useState<Role[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchRoles()
  }, [])

  async function fetchRoles() {
    try {
      const response = await fetch('/api/roles')
      if (response.ok) {
        const data = await response.json()
        setRoles(data)
      }
    } catch (error) {
      console.error('Failed to fetch roles')
    }
    setLoading(false)
  }

  if (loading) {
    return <div>Loading roles...</div>
  }

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">Roles</h2>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Role
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200">
              <th className="text-left py-3 px-4 font-medium">Role Name</th>
              <th className="text-left py-3 px-4 font-medium">Description</th>
              <th className="text-left py-3 px-4 font-medium">System Role</th>
              <th className="text-left py-3 px-4 font-medium">Users Assigned</th>
              <th className="text-left py-3 px-4 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {roles.map((role) => (
              <tr key={role.id} className="border-b border-slate-100">
                <td className="py-3 px-4">{role.roleName}</td>
                <td className="py-3 px-4">{role.description || '-'}</td>
                <td className="py-3 px-4">
                  {role.isSystemRole ? (
                    <span className="inline-flex px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800">
                      System
                    </span>
                  ) : (
                    <span className="text-slate-500">Custom</span>
                  )}
                </td>
                <td className="py-3 px-4">{role._count?.users || 0}</td>
                <td className="py-3 px-4">
                  <Button variant="outline" size="sm">Edit</Button>
                </td>
              </tr>
            ))}
            {roles.length === 0 && (
              <tr>
                <td colSpan={5} className="py-8 text-center text-slate-500">
                  No roles found. Add your first role to get started.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
