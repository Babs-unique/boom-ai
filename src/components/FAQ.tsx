import { useState } from 'react'
import { FAQS } from './constants.ts'

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className="py-24 px-8 border-t border-white/[0.07]">
      <div className="max-w-[720px] mx-auto">
        <div className="mb-14 text-center">
          <div className="text-[11px] text-[#FF2D2D] uppercase tracking-[1.5px] font-semibold mb-4">
            FAQ
          </div>
          <h2 className="text-3xl md:text-4xl xl:text-[44px] font-bold text-white tracking-[-1px]">
            Common questions.
          </h2>
        </div>

        <div className="flex flex-col">
          {FAQS.map((faq, i) => (
            <div key={faq.q} className="border-b border-white/[0.07]">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex justify-between items-center py-5 text-left gap-4 bg-transparent border-none cursor-pointer"
              >
                <span
                  className={`text-[15px] font-medium transition-colors duration-150 ${
                    open === i ? 'text-white' : 'text-white/80'
                  }`}
                >
                  {faq.q}
                </span>
                <span
                  className={`text-lg text-white/45 flex-shrink-0 inline-block transition-transform duration-200 ${
                    open === i ? 'rotate-45' : 'rotate-0'
                  }`}
                >
                  +
                </span>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  open === i ? 'max-h-[400px]' : 'max-h-0'
                }`}
              >
                <div className="pb-5">
                  <p className="text-sm text-white/45 leading-[1.75]">{faq.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
