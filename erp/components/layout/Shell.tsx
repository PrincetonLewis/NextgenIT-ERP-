'use client'

import { ReactNode } from 'react'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="lg:flex lg:min-h-screen">
        <Sidebar />
        <div className="flex-1 px-4 py-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <Topbar />
            <div className="mt-8">{children}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
