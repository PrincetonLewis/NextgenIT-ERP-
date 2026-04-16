'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Plus } from 'lucide-react'

interface Branch {
  id: string
  branchName: string
  branchCode: string
  city?: string
  managerUserId?: string
  status: string
  createdAt: string
}

export function BranchesTable() {
  const [branches, setBranches] = useState<Branch[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchBranches()
  }, [])

  async function fetchBranches() {
    try {
      const response = await fetch('/api/branches')
      if (response.ok) {
        const data = await response.json()
        setBranches(data)
      }
    } catch (error) {
      console.error('Failed to fetch branches')
    }
    setLoading(false)
  }

  if (loading) {
    return <div>Loading branches...</div>
  }

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">Branches</h2>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Add Branch
        </Button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200">
              <th className="text-left py-3 px-4 font-medium">Branch Name</th>
              <th className="text-left py-3 px-4 font-medium">Branch Code</th>
              <th className="text-left py-3 px-4 font-medium">City</th>
              <th className="text-left py-3 px-4 font-medium">Status</th>
              <th className="text-left py-3 px-4 font-medium">Created</th>
              <th className="text-left py-3 px-4 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {branches.map((branch) => (
              <tr key={branch.id} className="border-b border-slate-100">
                <td className="py-3 px-4">{branch.branchName}</td>
                <td className="py-3 px-4">{branch.branchCode}</td>
                <td className="py-3 px-4">{branch.city || '-'}</td>
                <td className="py-3 px-4">
                  <span className={`inline-flex px-2 py-1 text-xs rounded-full ${
                    branch.status === 'ACTIVE' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {branch.status}
                  </span>
                </td>
                <td className="py-3 px-4">{new Date(branch.createdAt).toLocaleDateString()}</td>
                <td className="py-3 px-4">
                  <Button variant="outline" size="sm">Edit</Button>
                </td>
              </tr>
            ))}
            {branches.length === 0 && (
              <tr>
                <td colSpan={6} className="py-8 text-center text-slate-500">
                  No branches found. Add your first branch to get started.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
