'use client'

import Link from 'next/link'
import { BookOpen, Building, Layers, ShieldCheck, Settings, Bell, ClipboardList, Users, LogOut } from 'lucide-react'

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: BookOpen },
  { href: '/dashboard/company', label: 'Company', icon: Building },
  { href: '/dashboard/branches', label: 'Branches', icon: Layers },
  { href: '/dashboard/departments', label: 'Departments', icon: ShieldCheck },
  { href: '/dashboard/users', label: 'Users', icon: Users },
  { href: '/dashboard/roles', label: 'Roles', icon: ClipboardList },
  { href: '/dashboard/settings', label: 'Settings', icon: Settings },
  { href: '/dashboard/notifications', label: 'Notifications', icon: Bell },
  { href: '/dashboard/audit-logs', label: 'Audit Logs', icon: ShieldCheck }
]

export function Sidebar() {
  return (
    <aside className="hidden w-72 shrink-0 border-r border-slate-200 bg-white p-6 lg:block">
      <div className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">ERP Platform</p>
        <p className="mt-4 text-2xl font-semibold text-slate-900">Mini ERP</p>
      </div>

      <nav className="space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-900"
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
