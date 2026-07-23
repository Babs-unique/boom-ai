import { METRICS } from './constants.ts'

export default function Metrics() {
  return (
    <section className="py-24 px-8 border-t border-b border-white/[0.07] bg-[#FF2D2D]/[0.02]">
      <div className="max-w-[1200px] mx-auto">
        <p className="text-[11px] text-white/25 text-center tracking-[1.5px] uppercase font-semibold mb-14">
          Measured outcomes across Boom institutions
        </p>

        <div className="md:grid md:grid-cols-2 lg:grid-cols-4 flex flex-wrap">
          {METRICS.map((metric, i) => (
            <div
              key={metric.label}
              className={`px-7 py-8 ${i > 0 ? 'border-l border-white/[0.07]' : ''}`}
            >
              <div className="text-5xl lg:text-[52px] font-extrabold text-white tracking-[-2px] leading-none mb-3">
                {metric.value}
              </div>
              <div className="text-[13px] text-white/45 leading-relaxed mb-1">{metric.label}</div>
              <div className="text-[12px] text-[#FF2D2D] font-medium">{metric.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
