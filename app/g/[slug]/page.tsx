'use client'
import { useEffect, useState, use } from 'react'
import { createClient } from '@/lib/supabase'
import type { Property, Section } from '@/types'

const LANG_LABELS: Record<string, string> = { en: 'EN', de: 'DE', fr: 'FR', is: 'IS' }

const DEMO_PROPERTY: Property = {
  id: 'demo', user_id: '', slug: 'demo', view_count: 0, created_at: '',
  name: 'Laugavegur Cottage', location: 'Reykjavík, Iceland',
  checkin_time: '15:00', checkout_time: '11:00',
  host_name: 'Anna', host_phone: '+354 611 0042',
}

const DEMO_SECTIONS: Section[] = [
  { id: '1', property_id: 'demo', sort_order: 0, icon: 'wifi', color: 'teal', created_at: '',
    title: 'WiFi & connectivity',
    content: 'Network: LaugavegurGuest\nPassword: northernlights2024\n\nSignal is strongest in the living room. Restart the white router by the TV if you have trouble.' },
  { id: '2', property_id: 'demo', sort_order: 1, icon: 'thermometer', color: 'amber', created_at: '',
    title: 'Heating & hot water',
    content: 'The thermostat is in the hallway — set to 21°C is comfortable.\n\nThe water smells slightly of sulphur — completely normal in Iceland! It comes straight from geothermal sources and is safe to drink.' },
  { id: '3', property_id: 'demo', sort_order: 2, icon: 'waves', color: 'blue', created_at: '',
    title: 'Hot tub',
    content: 'Temperature is set to 38°C. Shower before entering.\n\nReplace the cover when you\'re done — it keeps the heat in and protects the pump. Enjoy!' },
  { id: '4', property_id: 'demo', sort_order: 3, icon: 'moon', color: 'purple', created_at: '',
    title: 'Northern lights',
    content: 'Check vedur.is for the forecast (KP index 3+ is good).\n\nTurn off all outdoor lights and look north. Best viewing is 10–15 min outside Reykjavík. Peak season September–March.' },
  { id: '5', property_id: 'demo', sort_order: 4, icon: 'map-pin', color: 'coral', created_at: '',
    title: 'Local favourites',
    content: '☕ Brauð & Co — best bread in Iceland, 5 min walk\n🍺 Sæta svínið — cosy gastropub, locals love it\n♨️ Vesturbæjarlaug — neighbourhood pool, very authentic' },
  { id: '6', property_id: 'demo', sort_order: 5, icon: 'phone', color: 'pink', created_at: '',
    title: 'Emergency contacts',
    content: 'Emergency services: 112\nHost Anna: +354 611 0042\nNearest hospital: Landspítali, Hringbraut 101' },
]

const COLOR_CLASSES: Record<string, string> = {
  teal: 'bg-teal-100 text-teal-700',
  amber: 'bg-amber-100 text-amber-700',
  blue: 'bg-blue-100 text-blue-700',
  coral: 'bg-orange-100 text-orange-700',
  purple: 'bg-purple-100 text-purple-700',
  pink: 'bg-pink-100 text-pink-700',
  green: 'bg-green-100 text-green-700',
  gray: 'bg-gray-100 text-gray-700',
}

export default function GuestPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const [property, setProperty] = useState<Property | null>(null)
  const [sections, setSections] = useState<Section[]>([])
  const [open, setOpen] = useState<string | null>(null)
  const [lang, setLang] = useState('en')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      if (slug === 'demo') {
        setProperty(DEMO_PROPERTY)
        setSections(DEMO_SECTIONS)
        setOpen(DEMO_SECTIONS[0].id)
        setLoading(false)
        return
      }
      const supabase = createClient()
      const { data: prop } = await supabase.from('properties').select('*').eq('slug', slug).single()
      if (prop) {
        setProperty(prop)
        await supabase.from('properties').update({ view_count: (prop.view_count || 0) + 1 }).eq('id', prop.id)
        const { data: secs } = await supabase.from('sections').select('*').eq('property_id', prop.id).order('sort_order')
        setSections(secs || [])
        if (secs && secs.length > 0) setOpen(secs[0].id)
      }
      setLoading(false)
    }
    load()
  }, [slug])

  if (loading) return <div className="min-h-screen flex items-center justify-center text-gray-400 text-sm">Loading…</div>
  if (!property) return (
    <div className="min-h-screen flex items-center justify-center text-center px-6">
      <div>
        <div className="text-4xl mb-4">🏡</div>
        <h1 className="font-semibold text-gray-900">Handbook not found</h1>
        <p className="text-sm text-gray-500 mt-2">This link may have changed. Ask your host for the latest QR code.</p>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#1D9E75] px-5 pt-10 pb-6">
        <p className="text-[#9FE1CB] text-xs mb-1">Welcome to</p>
        <h1 className="text-white text-2xl font-semibold">{property.name}</h1>
        <p className="text-[#9FE1CB] text-sm mt-1">{property.location} · Check-out {property.checkout_time}</p>
      </div>

      {/* Language bar */}
      <div className="bg-white border-b border-gray-100 px-4 py-2 flex gap-2">
        {Object.entries(LANG_LABELS).map(([code, label]) => (
          <button key={code} onClick={() => setLang(code)}
            className={`text-xs px-3 py-1 rounded-full transition-colors ${lang === code ? 'bg-[#1D9E75] text-white' : 'text-gray-500 hover:bg-gray-100'}`}>
            {label}
          </button>
        ))}
        {lang !== 'en' && (
          <span className="text-xs text-gray-400 self-center ml-1">(Translation coming soon)</span>
        )}
      </div>

      {/* Sections */}
      <div className="divide-y divide-gray-100 bg-white mt-3 mx-3 rounded-xl overflow-hidden border border-gray-100">
        {sections.map((s) => (
          <div key={s.id}>
            <button className="w-full flex items-center gap-3 px-4 py-3.5 text-left hover:bg-gray-50 transition-colors"
              onClick={() => setOpen(open === s.id ? null : s.id)}>
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm flex-shrink-0 ${COLOR_CLASSES[s.color] || COLOR_CLASSES.gray}`}>
                ✦
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-gray-900">{s.title}</div>
              </div>
              <span className={`text-gray-400 text-xs transition-transform ${open === s.id ? 'rotate-180' : ''}`}>▾</span>
            </button>
            {open === s.id && (
              <div className="px-4 pb-4 pt-0">
                <div className="text-sm text-gray-600 leading-relaxed whitespace-pre-line pl-11">{s.content}</div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Host contact */}
      {property.host_name && (
        <div className="mx-3 mt-3 mb-8 card flex items-center gap-3">
          <div className="w-9 h-9 bg-[#E1F5EE] rounded-full flex items-center justify-center text-sm font-medium text-[#0F6E56] flex-shrink-0">
            {property.host_name[0]}
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">{property.host_name}</p>
            <p className="text-xs text-gray-500">{property.host_phone}</p>
          </div>
          {property.host_phone && (
            <a href={`tel:${property.host_phone}`} className="ml-auto text-xs btn-secondary px-3 py-1.5">Call</a>
          )}
        </div>
      )}

      <p className="text-center text-xs text-gray-300 pb-6">Powered by Staybook</p>
    </div>
  )
}
