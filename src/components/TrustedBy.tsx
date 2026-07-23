import { TRUSTED_INSTITUTIONS } from './constants.ts'

export default function TrustedBy() {
  return (
    <section className="border-t border-b border-white/[0.07] py-10 px-8 overflow-hidden">
      <div className="max-w-[1200px] mx-auto">
        <p className="text-[11px] text-white/25 text-center tracking-[1.5px] uppercase font-semibold mb-7">
          Trusted by admissions &amp; advising teams at
        </p>
        <div className="flex flex-wrap gap-x-8 gap-y-3 justify-center items-center">
          {TRUSTED_INSTITUTIONS.map(name => (
            <span key={name} className="text-[13.5px] text-white/30 font-medium whitespace-nowrap">
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
