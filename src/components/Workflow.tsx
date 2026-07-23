import { useState } from 'react'
import { WORKFLOW_STEPS } from './constants.ts'

const DETECT_STUDENTS = [
  { name: 'Jordan M.', risk: 94, flag: 'Missed 3 classes + financial hold', colorClass: 'text-[#FF2D2D]' },
  { name: 'Priya S.', risk: 78, flag: 'Grade decline + no advising contact', colorClass: 'text-[#F59E0B]' },
  { name: 'Carlos R.', risk: 71, flag: 'Registration hesitation detected', colorClass: 'text-[#F59E0B]' },
  { name: 'Aisha T.', risk: 45, flag: 'Minor attendance dip', colorClass: 'text-[#10B981]' },
]

const RETAIN_ROWS = [
  { label: 'Students flagged', value: '319', delta: '+23 this week', colorClass: 'text-white' },
  { label: 'Interventions approved', value: '281', delta: '88% rate', colorClass: 'text-[#10B981]' },
  { label: 'Students retained', value: '194', delta: '↑ 41% vs baseline', colorClass: 'text-[#10B981]' },
  { label: 'Tuition revenue saved', value: '$2.1M', delta: 'Estimated this semester', colorClass: 'text-[#6366F1]' },
]

export default function Workflow() {
  const [active, setActive] = useState(0)

  return (
    <section className="py-28 px-8 max-w-[1200px] mx-auto">

      {/* Header */}
      <div className="mb-16 max-w-[560px]">
        <div className="text-[11px] text-[#FF2D2D] uppercase tracking-[1.5px] font-semibold mb-4">
          How it works
        </div>
        <h2 className="text-3xl md:text-4xl xl:text-[48px] font-bold text-white tracking-[-1.2px] leading-[1.1]">
          From first signal to student retained,{' '}
          <span className="text-white/45">in one workflow.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

        {/* Step list */}
        <div>
          {WORKFLOW_STEPS.map((step, i) => (
            <div
              key={step.number}
              onClick={() => setActive(i)}
              className={`py-7 cursor-pointer transition-opacity duration-200 ${
                i < WORKFLOW_STEPS.length - 1 ? 'border-b border-white/[0.07]' : ''
              } ${active === i ? 'opacity-100' : 'opacity-50'}`}
            >
              <div className="flex gap-5 items-start">
                <div
                  className={`text-[11px] font-semibold tracking-wide pt-0.5 min-w-[24px] transition-colors duration-200 ${
                    active === i ? 'text-[#FF2D2D]' : 'text-white/25'
                  }`}
                >
                  {step.number}
                </div>
                <div>
                  <div className="text-xl font-bold text-white tracking-tight mb-1.5">
                    {step.title}
                  </div>
                  {active === i && (
                    <div>
                      <p className="text-sm text-white/45 leading-[1.7] mb-3">{step.description}</p>
                      <div className="flex gap-2 flex-wrap">
                        {step.tags.map(tag => (
                          <span
                            key={tag}
                            className="text-[11px] text-white/25 border border-white/[0.07] rounded-full px-2.5 py-0.5"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Visual panel */}
        <div className="bg-[#0E0E0E] border border-white/[0.07] rounded-[20px] p-8 min-h-[360px] lg:sticky lg:top-[100px]">
          <div className="mb-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF2D2D]/10 border border-[#FF2D2D]/20 mb-4">
              <span className="text-[11px] text-[#FF2D2D] font-semibold">
                Step {WORKFLOW_STEPS[active].number} — {WORKFLOW_STEPS[active].title}
              </span>
            </div>
            <div className="text-xl font-semibold text-white leading-[1.3] tracking-tight">
              {WORKFLOW_STEPS[active].headline}
            </div>
          </div>

          {/* Detect panel */}
          {active === 0 && (
            <div className="flex flex-col gap-2">
              {DETECT_STUDENTS.map(student => (
                <div
                  key={student.name}
                  className="flex items-center justify-between px-3.5 py-2.5 rounded-[10px] bg-white/[0.03] border border-white/[0.07]"
                >
                  <div>
                    <div className="text-[13px] font-semibold text-white">{student.name}</div>
                    <div className="text-[11px] text-white/25">{student.flag}</div>
                  </div>
                  <div className={`text-[13px] font-bold ${student.colorClass}`}>{student.risk}%</div>
                </div>
              ))}
            </div>
          )}

          {/* Resolve panel */}
          {active === 1 && (
            <div className="flex flex-col gap-3">
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.07]">
                <div className="text-[11px] text-white/25 mb-1">CASE — Jordan M.</div>
                <div className="text-[13px] text-white leading-relaxed mb-2">
                  Student has missed 3 of 5 sessions in CHEM 201. Financial aid hold placed last
                  Tuesday. No advisor contact in 34 days.
                </div>
                <div className="text-[11px] text-[#FF2D2D] font-semibold">
                  Recommended: Outreach + hold escalation
                </div>
              </div>
              <div className="flex gap-2">
                <button className="flex-1 py-2.5 rounded-[10px] bg-[#10B981]/12 border border-[#10B981]/25 text-[#10B981] text-xs font-semibold">
                  ✓ Approve &amp; Send
                </button>
                <button className="flex-1 py-2.5 rounded-[10px] bg-white/[0.04] border border-white/[0.07] text-white/45 text-xs">
                  Modify
                </button>
              </div>
            </div>
          )}

          {/* Retain panel */}
          {active === 2 && (
            <div className="flex flex-col">
              {RETAIN_ROWS.map(row => (
                <div
                  key={row.label}
                  className="flex justify-between items-center py-2.5 border-b border-white/[0.07]"
                >
                  <span className="text-xs text-white/45">{row.label}</span>
                  <div className="text-right">
                    <div className={`text-base font-bold ${row.colorClass}`}>{row.value}</div>
                    <div className="text-[10px] text-white/25">{row.delta}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
