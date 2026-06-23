import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="border-b border-gray-100 px-6 py-4 flex items-center justify-between max-w-5xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-[#1D9E75] rounded-lg flex items-center justify-center">
            <span className="text-white text-xs font-bold">S</span>
          </div>
          <span className="font-semibold text-gray-900">Staybook</span>
        </div>
        <div className="flex gap-3">
          <Link href="/auth/login" className="text-sm text-gray-600 hover:text-gray-900 px-3 py-2">Log in</Link>
          <Link href="/auth/signup" className="btn-primary">Get started free</Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-20 pb-16 text-center">
        <div className="inline-block bg-[#E1F5EE] text-[#0F6E56] text-xs font-medium px-3 py-1 rounded-full mb-6">
          Built for Iceland guesthouses
        </div>
        <h1 className="text-4xl font-semibold text-gray-900 leading-tight mb-5">
          Your guests deserve a better welcome
        </h1>
        <p className="text-lg text-gray-500 mb-8 max-w-xl mx-auto">
          Create a beautiful digital handbook for your property. Guests scan a QR code on arrival — no app download needed. Stop answering the same questions over and over.
        </p>
        <div className="flex gap-3 justify-center">
          <Link href="/auth/signup" className="btn-primary text-base px-6 py-3">Create your handbook →</Link>
          <Link href="/g/demo" className="btn-secondary text-base px-6 py-3">See guest view</Link>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-4xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { icon: '📱', title: 'QR code access', desc: 'Print one QR code, place it in your property. Guests scan and get everything instantly.' },
          { icon: '🌍', title: 'Auto-translated', desc: 'Your handbook is automatically translated into English, German, French, and more.' },
          { icon: '♨️', title: 'Iceland-ready templates', desc: 'Pre-built sections for hot tubs, geothermal heating, northern lights tips, and sulphur water.' },
        ].map((f) => (
          <div key={f.title} className="card">
            <div className="text-2xl mb-3">{f.icon}</div>
            <h3 className="font-medium text-gray-900 mb-2">{f.title}</h3>
            <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="max-w-3xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-semibold text-center text-gray-900 mb-8">Simple pricing</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card border-gray-200">
            <div className="text-sm text-gray-500 mb-1">Free</div>
            <div className="text-3xl font-semibold text-gray-900 mb-4">€0<span className="text-base font-normal text-gray-400">/mo</span></div>
            <ul className="text-sm text-gray-600 space-y-2 mb-6">
              {['1 property', 'Up to 5 sections', 'QR code', 'Basic analytics'].map(f => (
                <li key={f} className="flex gap-2"><span className="text-[#1D9E75]">✓</span>{f}</li>
              ))}
            </ul>
            <Link href="/auth/signup" className="btn-secondary w-full text-center block">Get started</Link>
          </div>
          <div className="card border-[#1D9E75] border-2">
            <div className="text-xs bg-[#E1F5EE] text-[#0F6E56] px-2 py-1 rounded-full inline-block mb-2">Most popular</div>
            <div className="text-sm text-gray-500 mb-1">Pro</div>
            <div className="text-3xl font-semibold text-gray-900 mb-4">€15<span className="text-base font-normal text-gray-400">/mo</span></div>
            <ul className="text-sm text-gray-600 space-y-2 mb-6">
              {['Unlimited properties', 'Unlimited sections', 'Auto-translation', 'Analytics dashboard', 'Custom branding', 'Priority support'].map(f => (
                <li key={f} className="flex gap-2"><span className="text-[#1D9E75]">✓</span>{f}</li>
              ))}
            </ul>
            <Link href="/auth/signup" className="btn-primary w-full text-center block">Start free trial</Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-8 text-center text-sm text-gray-400">
        <p>Made in Reykjavík 🇮🇸 · <a href="mailto:hello@staybook.is" className="hover:text-gray-600">hello@staybook.is</a></p>
      </footer>
    </main>
  )
}
