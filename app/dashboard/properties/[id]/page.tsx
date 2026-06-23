'use client'
import { useEffect, useState, use } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase'
import type { Property, Section } from '@/types'
import { SECTION_ICONS } from '@/lib/utils'

export default function PropertyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [property, setProperty] = useState<Property | null>(null)
  const [sections, setSections] = useState<Section[]>([])
  const [loading, setLoading] = useState(true)
  const [editingSection, setEditingSection] = useState<Section | null>(null)
  const [newSection, setNewSection] = useState(false)
  const [form, setForm] = useState({ title: '', content: '', icon: 'wifi', color: 'teal' })
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')

  function showToast(msg: string) {
    setToast(msg)
    setTimeout(() => setToast(''), 2500)
  }

  useEffect(() => {
    async function load() {
      const supabase = createClient()
      const [{ data: prop }, { data: secs }] = await Promise.all([
        supabase.from('properties').select('*').eq('id', id).single(),
        supabase.from('sections').select('*').eq('property_id', id).order('sort_order'),
      ])
      setProperty(prop)
      setSections(secs || [])
      setLoading(false)
    }
    load()
  }, [id])

  async function saveSection() {
    setSaving(true)
    const supabase = createClient()
    if (editingSection) {
      const { data } = await supabase.from('sections').update(form).eq('id', editingSection.id).select().single()
      setSections(s => s.map(x => x.id === editingSection.id ? data! : x))
      setEditingSection(null)
    } else {
      const { data } = await supabase.from('sections').insert({ ...form, property_id: id, sort_order: sections.length }).select().single()
      setSections(s => [...s, data!])
      setNewSection(false)
    }
    setForm({ title: '', content: '', icon: 'wifi', color: 'teal' })
    setSaving(false)
    showToast('Section saved!')
  }

  async function deleteSection(sid: string) {
    const supabase = createClient()
    await supabase.from('sections').delete().eq('id', sid)
    setSections(s => s.filter(x => x.id !== sid))
    showToast('Section deleted')
  }

  function startEdit(s: Section) {
    setEditingSection(s)
    setForm({ title: s.title, content: s.content, icon: s.icon, color: s.color })
    setNewSection(false)
  }

  function startNew() {
    setNewSection(true)
    setEditingSection(null)
    setForm({ title: '', content: '', icon: 'wifi', color: 'teal' })
  }

  if (loading) return <div className="text-sm text-gray-400 py-12 text-center">Loading...</div>
  if (!property) return <div className="text-sm text-gray-400 py-12 text-center">Property not found</div>

  const guestUrl = `${typeof window !== 'undefined' ? window.location.origin : ''}/g/${property.slug}`

  return (
    <div className="max-w-2xl">
      <div className="mb-6">
        <Link href="/dashboard" className="text-sm text-gray-500 hover:text-gray-700">← All properties</Link>
        <div className="flex items-center justify-between mt-2">
          <div>
            <h1 className="text-xl font-semibold text-gray-900">{property.name}</h1>
            <p className="text-sm text-gray-500">{property.location}</p>
          </div>
          <Link href={`/g/${property.slug}`} target="_blank" className="btn-secondary text-xs">
            Preview guest view →
          </Link>
        </div>
      </div>

      {/* QR / Link box */}
      <div className="card bg-[#E1F5EE] border-[#9FE1CB] mb-6 flex items-center gap-4">
        <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-2xl flex-shrink-0">📱</div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-[#085041]">Guest link</p>
          <p className="text-xs font-mono text-[#0F6E56] truncate">{guestUrl}</p>
        </div>
        <button onClick={() => { navigator.clipboard.writeText(guestUrl); showToast('Link copied!') }}
          className="text-xs bg-[#1D9E75] text-white px-3 py-1.5 rounded-lg whitespace-nowrap">Copy link</button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { label: 'Guest views', value: property.view_count || 0 },
          { label: 'Sections', value: sections.length },
          { label: 'Check-out', value: property.checkout_time },
        ].map(s => (
          <div key={s.label} className="card text-center">
            <div className="text-xl font-semibold text-gray-900">{s.value}</div>
            <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Section editor */}
      {(editingSection || newSection) && (
        <div className="card border-[#1D9E75] border mb-4">
          <h3 className="font-medium text-gray-900 mb-3">{editingSection ? 'Edit section' : 'New section'}</h3>
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Title</label>
              <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1D9E75]"
                placeholder="Section title" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Content</label>
              <textarea value={form.content} onChange={e => setForm(f => ({ ...f, content: e.target.value }))}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1D9E75] h-28 resize-y"
                placeholder="What should guests know?" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-2">Icon & colour</label>
              <div className="flex flex-wrap gap-2">
                {SECTION_ICONS.map(icon => (
                  <button key={icon.value} type="button"
                    onClick={() => setForm(f => ({ ...f, icon: icon.value, color: icon.color }))}
                    className={`text-xs px-2.5 py-1 rounded-lg border transition-colors ${form.icon === icon.value ? 'border-[#1D9E75] bg-[#E1F5EE] text-[#0F6E56]' : 'border-gray-200 text-gray-600 hover:border-gray-300'}`}>
                    {icon.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex gap-2 justify-end pt-1">
              <button onClick={() => { setEditingSection(null); setNewSection(false) }} className="btn-secondary text-xs px-3 py-1.5">Cancel</button>
              <button onClick={saveSection} disabled={saving || !form.title} className="btn-primary text-xs px-3 py-1.5">
                {saving ? 'Saving...' : 'Save section'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sections list */}
      <div className="space-y-2 mb-4">
        {sections.map((s) => (
          <div key={s.id} className="card flex items-center gap-3">
            <div className="text-lg">📝</div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-gray-900">{s.title}</div>
              <div className="text-xs text-gray-400 truncate">{s.content.slice(0, 60)}…</div>
            </div>
            <div className="flex gap-1.5">
              <button onClick={() => startEdit(s)} className="text-xs border border-gray-200 px-2.5 py-1 rounded-lg hover:bg-gray-50 text-gray-600">Edit</button>
              <button onClick={() => deleteSection(s.id)} className="text-xs border border-gray-200 px-2.5 py-1 rounded-lg hover:bg-red-50 hover:border-red-200 hover:text-red-600 text-gray-400">Delete</button>
            </div>
          </div>
        ))}
      </div>

      <button onClick={startNew} className="w-full border-2 border-dashed border-gray-200 rounded-xl py-3 text-sm text-gray-500 hover:border-gray-300 hover:bg-gray-50 transition-colors">
        + Add section
      </button>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-sm px-4 py-2 rounded-full shadow-lg">
          {toast}
        </div>
      )}
    </div>
  )
}
