import { CompanyForm } from '@/components/forms/CompanyForm'

export default function CompanyPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Company Profile</p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-900">Company information</h1>
        </div>
      </div>

      <CompanyForm />
    </div>
  )
}
