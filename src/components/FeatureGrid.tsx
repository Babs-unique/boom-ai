import { FEATURES } from './constants.ts'

export default function FeatureGrid() {
  return (
    <section className="py-24 px-8 max-w-[1200px] mx-auto">
      <div className="mb-14 max-w-[500px]">
        <div className="text-[11px] text-[#FF2D2D] uppercase tracking-[1.5px] font-semibold mb-4">
          Platform
        </div>
        <h2 className="text-3xl md:text-4xl xl:text-[44px] font-bold text-white tracking-[-1px] leading-[1.12]">
          Everything your team needs.{' '}
          <span className="text-white/45">Nothing it doesn&apos;t.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {FEATURES.map(feature => (
          <div
            key={feature.title}
            className="bg-[#0E0E0E] border border-white/[0.07] rounded-[18px] p-7 hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(0,0,0,0.4)] hover:border-white/[0.12] transition-all duration-200"
          >
            <div className="w-9 h-9 rounded-[10px] bg-[#FF2D2D]/10 flex items-center justify-center text-lg text-[#FF2D2D] mb-4">
              {feature.icon}
            </div>
            <div className="text-[15px] font-semibold text-white mb-2.5 tracking-tight">
              {feature.title}
            </div>
            <div className="text-[13px] text-white/45 leading-[1.65]">{feature.description}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
