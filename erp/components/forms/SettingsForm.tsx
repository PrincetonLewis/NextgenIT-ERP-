'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'

const settingsSchema = z.object({
  currency: z.string().optional(),
  timezone: z.string().optional(),
  date_format: z.string().optional(),
  invoice_prefix: z.string().optional(),
  quote_prefix: z.string().optional(),
  receipt_prefix: z.string().optional(),
  customer_code_prefix: z.string().optional(),
  logo: z.string().optional(),
  company_display_name: z.string().optional()
})

type SettingsValues = z.infer<typeof settingsSchema>

export function SettingsForm() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [settings, setSettings] = useState<Record<string, string>>({})

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<SettingsValues>({
    resolver: zodResolver(settingsSchema)
  })

  useEffect(() => {
    fetchSettings()
  }, [])

  async function fetchSettings() {
    try {
      const response = await fetch('/api/settings')
      if (response.ok) {
        const data = await response.json()
        const settingsObj = data.reduce((acc: any, setting: any) => {
          acc[setting.key] = setting.value
          return acc
        }, {})
        setSettings(settingsObj)
        reset(settingsObj)
      }
    } catch (error) {
      console.error('Failed to fetch settings')
    }
    setLoading(false)
  }

  async function onSubmit(values: SettingsValues) {
    setSaving(true)
    try {
      const settingsArray = Object.entries(values).map(([key, value]) => ({
        key,
        value: value || ''
      }))
      const response = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settingsArray)
      })
      if (response.ok) {
        alert('Settings updated successfully')
        fetchSettings()
      } else {
        alert('Failed to update settings')
      }
    } catch (error) {
      alert('Error updating settings')
    }
    setSaving(false)
  }

  if (loading) {
    return <div>Loading settings...</div>
  }

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-6">General Settings</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="currency">Currency</Label>
              <Input id="currency" {...register('currency')} />
            </div>
            <div>
              <Label htmlFor="timezone">Timezone</Label>
              <Input id="timezone" {...register('timezone')} />
            </div>
            <div>
              <Label htmlFor="date_format">Date Format</Label>
              <Input id="date_format" {...register('date_format')} />
            </div>
          </div>
        </form>
      </Card>

      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-6">Numbering</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="invoice_prefix">Invoice Prefix</Label>
            <Input id="invoice_prefix" {...register('invoice_prefix')} />
          </div>
          <div>
            <Label htmlFor="quote_prefix">Quote Prefix</Label>
            <Input id="quote_prefix" {...register('quote_prefix')} />
          </div>
          <div>
            <Label htmlFor="receipt_prefix">Receipt Prefix</Label>
            <Input id="receipt_prefix" {...register('receipt_prefix')} />
          </div>
          <div>
            <Label htmlFor="customer_code_prefix">Customer Code Prefix</Label>
            <Input id="customer_code_prefix" {...register('customer_code_prefix')} />
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h2 className="text-xl font-semibold mb-6">Branding</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="logo">Logo URL</Label>
            <Input id="logo" {...register('logo')} />
          </div>
          <div>
            <Label htmlFor="company_display_name">Company Display Name</Label>
            <Input id="company_display_name" {...register('company_display_name')} />
          </div>
        </div>
      </Card>

      <div className="flex gap-4">
        <Button type="submit" disabled={saving} onClick={handleSubmit(onSubmit)}>
          {saving ? 'Saving...' : 'Save Settings'}
        </Button>
        <Button type="button" variant="outline" onClick={() => reset(settings)}>
          Reset
        </Button>
      </div>
    </div>
  )
}
