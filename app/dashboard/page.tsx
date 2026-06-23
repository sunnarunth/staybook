'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase'
import type { Property } from '@/types'

export default function DashboardPage() {
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      const supabase = createClient()
      const { data } = await supabase
        .from('properties')
        .select('*')
        .order('created_at', { ascending: false })
      setProperties(data || [])
      setLoading(false)
    }
    load()
  }, [])

  if (loading) return <div className="text-sm text-gray-400 py-12 text-center">Loading...</div>

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Your properties</h1>
          <p className="text-sm text-gray-500 mt-0.5">{properties.length} property{properties.length !== 1 ? 'ies' : 'y'}</p>
        </div>
        <Link href="/dashboard/properties/new" className="btn-primary">+ Add property</Link>
      </div>

      {properties.length === 0 ? (
        <div className="card text-center py-16">
          <div className="text-4xl mb-4">🏡</div>
          <h2 className="font-medium text-gray-900 mb-2">Add your first property</h2>
          <p className="text-sm text-gray-500 mb-6">Create a digital handbook guests can access by scanning a QR code.</p>
          <Link href="/dashboard/properties/new" className="btn-primary">Create handbook</Link>
        </div>
      ) : (
        <div className="grid gap-4">
          {properties.map((p) => (
            <div key={p.id} className="card flex items-center justify-between">
              <div>
                <h2 className="font-medium text-gray-900">{p.name}</h2>
                <p className="text-sm text-gray-500 mt-0.5">{p.location} · {p.view_count || 0} guest views</p>
                <p className="text-xs text-[#1D9E75] font-mono mt-1">staybook.is/g/{p.slug}</p>
              </div>
              <div className="flex gap-2">
                <Link href={`/g/${p.slug}`} className="btn-secondary text-xs px-3 py-1.5">Preview</Link>
                <Link href={`/dashboard/properties/${p.id}`} className="btn-primary text-xs px-3 py-1.5">Edit</Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
