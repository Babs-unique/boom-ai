import { ADVISOR_POINTS } from './constants'

export default function AdvisorControl() {
  return (
    <section className="py-24 px-8 border-t border-white/[0.07] bg-white/[0.01]">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

        {/* Left */}
        <div>
          <div className="text-[11px] text-[#FF2D2D] uppercase tracking-[1.5px] font-semibold mb-4">
            Human in the loop
          </div>
          <h2 className="text-3xl md:text-4xl xl:text-[44px] font-bold text-white tracking-[-1px] leading-[1.12] mb-5">
            Advisors stay in control.{' '}
            <span className="text-white/45">Always.</span>
          </h2>
          <p className="text-[15.5px] text-white/45 leading-[1.7] mb-9">
            Boom is built around a fundamental principle: AI surfaces the signal, humans make the
            call. Every recommendation requires advisor review. Every action is logged. No student
            is contacted without human approval.
          </p>
          <a
            href="#"
            className="text-[13.5px] text-[#FF2D2D] inline-flex items-center gap-1.5 font-medium hover:gap-2.5 transition-all duration-150"
          >
            How advisors use Boom →
          </a>
        </div>

        {/* Right: 2x2 card grid */}
      <div className="sm:grid sm:grid-cols-2 gap-4 flex flex-wrap">
{ADVISOR_POINTS.map(point => { 
                const IconComponent = point.icon;
                
                return (
                <div
                    key={point.title}
                    className="bg-[#0E0E0E] border border-white/[0.07] rounded-2xl p-5 hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(0,0,0,0.4)] hover:border-white/[0.12] transition-all duration-200"
                >
                    <div className="mb-3 bg-[#FF2D2D]/10 w-9 h-9 rounded-[10px] flex items-center justify-center text-[#FF2D2D]">
                    <IconComponent size={22} />
                    </div>
                    <div className="text-[13.5px] font-semibold text-white mb-2 leading-snug">
                    {point.title}
                    </div>
                    <div className="text-[12.5px] text-white/45 leading-[1.65]">
                    {point.description}
                    </div>
                </div>
                );
            })}
        </div>
      </div>
    </section>
  )
}
