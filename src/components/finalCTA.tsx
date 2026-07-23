import { useState } from 'react'

export default function FinalCTA() {
  const [email, setEmail] = useState('')

  return (
    <section className="py-28 px-8 text-center relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-[radial-gradient(ellipse,rgba(255,45,45,0.08)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative max-w-[600px] mx-auto">
        <div className="text-[11px] text-[#FF2D2D] uppercase tracking-[1.5px] font-semibold mb-5">
          Get started
        </div>
        <h2 className="text-4xl md:text-5xl xl:text-[60px] font-extrabold text-white tracking-[-2px] leading-[1.05] mb-5">
          Bring us a semester of your data.
        </h2>
        <p className="text-base text-white/45 leading-[1.65] mb-10">
          We&apos;ll show you exactly which students are at risk right now — before your semester
          begins. No integration required to get started.
        </p>

        <div className="flex flex-col sm:flex-row gap-2.5 w-full sm:w-[440px] mx-auto mb-5">
          <input
            type="email"
            placeholder="your@university.edu"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="flex-1 px-4 py-3 rounded-[10px] bg-white/[0.05] border border-white/[0.12] text-white text-sm outline-none placeholder:text-white/25 focus:border-white/25 transition-colors duration-150"
          />
          <button className="px-5 py-3 rounded-[10px] bg-[#FF2D2D] hover:bg-[#CC1F1F] text-white text-sm font-semibold whitespace-nowrap transition-colors duration-150">
            Start a pilot →
          </button>
        </div>

        <div className="flex justify-center flex-wrap gap-6">
          {['No integration required', 'Results in 48 hours', 'Free pilot semester'].map(item => (
            <span key={item} className="text-xs text-white/25 flex items-center gap-1.5">
              <span className="text-[#10B981]">✓</span>
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
