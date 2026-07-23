import demoVideo from '../assets/boom-ai.mp4'

export default function Hero() {
  return (
    <section className="min-h-screen pt-[100px] sm:pb-12 pb-10 px-8 flex items-center justify-center">
      {/* Changed to lg:flex-row and updated max-width */}
      <div className="max-w-[1400px] w-full flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
        
        {/* ── Left Content ── */}
        {/* Added lg:w-1/2 to split space on larger screens */}
        <div className="flex flex-col gap-6 w-full lg:w-1/2">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/[0.07] bg-white/[0.03] w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF2D2D] shadow-[0_0_6px_#FF2D2D] animate-pulse-glow" />
            <span className="text-xs text-white/45 tracking-wide">
              Now deployed at 40+ institutions
            </span>
          </div>

          {/* Headline */}
          {/* Removed md:w-[50%] restriction so text fills its half of the row */}
          <h1 className="text-4xl md:text-5xl xl:text-[58px] font-bold text-white leading-[1.08] tracking-[-1.5px]">
            We clear the blockers pushing students <br />
            <span className="text-[#FF2D2D]">Out.</span>
          </h1>

          {/* Sub-copy */}
          <p className="text-[17px] text-white/45 leading-[1.65] max-w-[420px]">
            Booms run your registration holds, aid problems, and drop queue to resolution, your advisor just approves. Ypu keep more students; we do the work
          </p>

          {/* CTAs */}
          <div className="flex gap-3 items-center flex-wrap">
            <button className="text-sm font-semibold text-white bg-[#FF2D2D] hover:bg-[#CC1F1F] hover:-translate-y-px transition-all duration-150 rounded-[10px] px-[22px] py-[11px] shadow-[0_4px_16px_rgba(255,45,45,0.3)]">
              Start a pilot
            </button>
            <button className="text-sm text-white/45 hover:text-white border border-white/[0.07] hover:border-white/20 hover:-translate-y-px transition-all duration-150 rounded-[10px] px-[22px] py-[10px] flex items-center gap-1.5">
              See how it works <span className="text-base">→</span>
            </button>
          </div>

          {/* Inline stats */}
          <div className="flex gap-8 pt-4 border-t border-white/[0.07] mt-2">
            {[
              { value: '51.7%', label: 'in highest-risk tier' },
              { value: '41%', label: 'dropout reduction' },
              { value: '18hr', label: 'to go live' },
            ].map(stat => (
              <div key={stat.label}>
                <div className="text-[22px] font-bold text-white tracking-tight">{stat.value}</div>
                <div className="text-xs text-white/25 mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right: video + floating cards ── */}
        {/* Added lg:w-1/2 to balance the split layout */}
        <div className="relative w-full lg:w-1/2">
          {/* Ambient glow */}
          <div className="absolute -inset-10 rounded-3xl bg-[radial-gradient(ellipse_at_center,rgba(255,45,45,0.12)_0%,transparent_70%)] blur-2xl pointer-events-none animate-pulse-glow" />

          {/* Video */}
          <div className="rounded-[20px] overflow-hidden border border-white/10 shadow-[0_32px_80px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,255,255,0.04)] bg-[#0a0a0a]">
            <video src={demoVideo} autoPlay muted loop playsInline className="w-full block h-50 md:h-100 object-contain" />
          </div>

          {/* Floating card: AI Confidence */}
          {/* <div className="animate-float absolute -top-6 -right-7 bg-[#0E0E0E] border border-white/10 rounded-2xl p-4 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.5)] min-w-[160px]"> ... </div> */}

          {/* Floating card: Hold Removed */}
          {/* <div className="animate-float-delayed absolute -bottom-6 -left-7 bg-[#0E0E0E] border border-white/10 rounded-2xl p-3.5 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.5)] min-w-[190px]"> ... </div> */}

          {/* Floating card: Advisor status */}
          {/* <div className="animate-float [animation-delay:2.5s] absolute bottom-14 -right-8 bg-[#0E0E0E] border border-white/10 rounded-2xl px-3.5 py-2.5 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.5)]"> ... </div> */}
        </div>

      </div>
    </section>
  )
}
