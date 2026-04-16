'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'

const companySchema = z.object({
  companyName: z.string().min(1, 'Company name is required'),
  legalName: z.string().optional(),
  email: z.string().email('Valid email required'),
  phone: z.string().optional(),
  website: z.string().url().optional().or(z.literal('')),
  addressLine1: z.string().optional(),
  addressLine2: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().optional(),
  pincode: z.string().optional(),
  defaultCurrency: z.string().optional(),
  timezone: z.string().optional(),
  financialYearStart: z.string().optional()
})

type CompanyValues = z.infer<typeof companySchema>

export function CompanyForm() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [company, setCompany] = useState<any>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<CompanyValues>({
    resolver: zodResolver(companySchema)
  })

  useEffect(() => {
    fetch('/api/company')
      .then(res => res.json())
      .then(data => {
        setCompany(data)
        reset(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [reset])

  async function onSubmit(values: CompanyValues) {
    setSaving(true)
    try {
      const response = await fetch('/api/company', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values)
      })
      if (response.ok) {
        alert('Company updated successfully')
      } else {
        alert('Failed to update company')
      }
    } catch (error) {
      alert('Error updating company')
    }
    setSaving(false)
  }

  if (loading) {
    return <div>Loading company data...</div>
  }

  return (
    <Card className="p-6">
      <h2 className="text-xl font-semibold mb-6">Company Profile</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="companyName">Company Name *</Label>
            <Input id="companyName" {...register('companyName')} />
            {errors.companyName && <p className="text-sm text-red-600 mt-1">{errors.companyName.message}</p>}
          </div>
          <div>
            <Label htmlFor="legalName">Legal Name</Label>
            <Input id="legalName" {...register('legalName')} />
          </div>
          <div>
            <Label htmlFor="email">Email *</Label>
            <Input id="email" type="email" {...register('email')} />
            {errors.email && <p className="text-sm text-red-600 mt-1">{errors.email.message}</p>}
          </div>
          <div>
            <Label htmlFor="phone">Phone</Label>
            <Input id="phone" {...register('phone')} />
          </div>
          <div>
            <Label htmlFor="website">Website</Label>
            <Input id="website" {...register('website')} />
          </div>
          <div>
            <Label htmlFor="defaultCurrency">Default Currency</Label>
            <Input id="defaultCurrency" {...register('defaultCurrency')} />
          </div>
          <div>
            <Label htmlFor="timezone">Timezone</Label>
            <Input id="timezone" {...register('timezone')} />
          </div>
          <div>
            <Label htmlFor="financialYearStart">Financial Year Start</Label>
            <Input id="financialYearStart" {...register('financialYearStart')} />
          </div>
        </div>

        <div>
          <h3 className="text-lg font-medium mb-4">Address</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <Label htmlFor="addressLine1">Address Line 1</Label>
              <Input id="addressLine1" {...register('addressLine1')} />
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="addressLine2">Address Line 2</Label>
              <Input id="addressLine2" {...register('addressLine2')} />
            </div>
            <div>
              <Label htmlFor="city">City</Label>
              <Input id="city" {...register('city')} />
            </div>
            <div>
              <Label htmlFor="state">State</Label>
              <Input id="state" {...register('state')} />
            </div>
            <div>
              <Label htmlFor="country">Country</Label>
              <Input id="country" {...register('country')} />
            </div>
            <div>
              <Label htmlFor="pincode">Pincode</Label>
              <Input id="pincode" {...register('pincode')} />
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <Button type="submit" disabled={saving}>
            {saving ? 'Saving...' : 'Save Changes'}
          </Button>
          <Button type="button" variant="outline" onClick={() => reset(company)}>
            Reset
          </Button>
        </div>
      </form>
    </Card>
  )
}
