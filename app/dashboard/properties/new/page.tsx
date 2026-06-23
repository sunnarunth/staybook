'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase'
import { slugify } from '@/lib/utils'

const ICELAND_TEMPLATES = [
  { title: 'WiFi & connectivity', content: 'Network: [YourNetwork]\nPassword: [YourPassword]\n\nSignal is strongest in the living room. Restart the white router if you have trouble.', icon: 'wifi', color: 'teal' },
  { title: 'Heating & hot water', content: 'The thermostat is in the hallway — set it between 20–22°C for comfort.\n\nThe water in Iceland comes from geothermal sources and may smell slightly of sulphur. This is completely normal and safe to drink!', icon: 'thermometer', color: 'amber' },
  { title: 'Hot tub', content: 'Remove the cover before entering. Temperature is set to 38°C.\n\nPlease shower before entering and replace the cover when you\'re done — it keeps the heat in overnight.', icon: 'waves', color: 'blue' },
  { title: 'Northern lights', content: 'Check vedur.is for the aurora forecast (KP index 3+ is good).\n\nTurn off all outdoor lights and look north. The best viewing is 10–15 min outside Reykjavík away from light pollution. Peak season: September–March.', icon: 'moon', color: 'purple' },
  { title: 'Local favourites', content: 'Add your personal recommendations here — restaurants, coffee shops, hidden gems, local experiences guests will love.', icon: 'map-pin', color: 'coral' },
  { title: 'Emergency contacts', content: 'Emergency services: 112\nHost: [Your phone number]\nNearest hospital: [Hospital name & address]', icon: 'phone', color: 'pink' },
]

export default function NewPropertyPage() {
  const [name, setName] = useState('')
  const [location, setLocation] = useState('')
  const [hostName, setHostName] = useState('')
  const [hostPhone, setHostPhone] = useState('')
  const [checkin, setCheckin] = useState('15:00')
  const [checkout, setCheckout] = useState('11:00')
  const [useTemplates, setUseTemplates] = useState(true)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { setError('Not logged in'); setLoading(false); return }

    const slug = slugify(name) + '-' + Math.random().toString(36).slice(2, 6)
    const { data: property, error: propError } = await supabase
      .from('properties')
      .insert({ user_id: user.id, name, slug, location, host_name: hostName, host_phone: hostPhone, checkin_time: checkin, checkout_time: checkout, view_count: 0 })
      .select().single()

    if (propError) { setError(propError.message); setLoading(false); return }

    if (useTemplates && property) {
      const sections = ICELAND_TEMPLATES.map((t, i) => ({ property_id: property.id, ...t, sort_order: i }))
      await supabase.from('sections').insert(sections)
    }

    router.push(`/dashboard/properties/${property.id}`)
  }

  return (
    <div className="max-w-xl">
      <div className="mb-6">
        <Link href="/dashboard" className="text-sm text-gray-500 hover:text-gray-700">← Back</Link>
        <h1 className="text-xl font-semibold text-gray-900 mt-2">New property</h1>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">{error}</p>}
        <div className="card space-y-4">
          <h2 className="font-medium text-gray-900">Property details</h2>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Property name *</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1D9E75]"
              placeholder="Laugavegur Cottage" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
            <input type="text" value={location} onChange={e => setLocation(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1D9E75]"
              placeholder="Reykjavík, Iceland" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Check-in</label>
              <input type="time" value={checkin} onChange={e => setCheckin(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1D9E75]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Check-out</label>
              <input type="time" value={checkout} onChange={e => setCheckout(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1D9E75]" />
            </div>
          </div>
        </div>
        <div className="card space-y-4">
          <h2 className="font-medium text-gray-900">Host contact</h2>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Your name</label>
            <input type="text" value={hostName} onChange={e => setHostName(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1D9E75]"
              placeholder="Anna" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone number</label>
            <input type="tel" value={hostPhone} onChange={e => setHostPhone(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1D9E75]"
              placeholder="+354 611 0042" />
          </div>
        </div>
        <div className="card">
          <label className="flex items-start gap-3 cursor-pointer">
            <input type="checkbox" checked={useTemplates} onChange={e => setUseTemplates(e.target.checked)}
              className="mt-0.5 accent-[#1D9E75]" />
            <div>
              <div className="text-sm font-medium text-gray-900">Use Iceland starter templates</div>
              <div className="text-xs text-gray-500 mt-0.5">Pre-fills sections for WiFi, geothermal heating, hot tub, northern lights, and more. You can edit everything after.</div>
            </div>
          </label>
        </div>
        <button type="submit" disabled={loading} className="btn-primary w-full py-3">
          {loading ? 'Creating...' : 'Create handbook →'}
        </button>
      </form>
    </div>
  )
}
