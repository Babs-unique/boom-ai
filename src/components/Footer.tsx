import boomLogo from '../assets/boom-logo.png'
const COLS = [
  {
    title: 'Product',
    links: ['How it works', 'Integrations', 'Pricing', 'Security', 'Changelog'],
  },
  {
    title: 'Company',
    links: ['About', 'Blog', 'Careers', 'Press', 'Contact'],
  },
  {
    title: 'Resources',
    links: ['Documentation', 'Case studies', 'Webinars', 'Help center', 'API'],
  },
  {
    title: 'Legal',
    links: ['Privacy', 'Terms', 'FERPA compliance', 'Cookie policy'],
  },
]

export default function Footer() {
  return (
    <footer className="px-8 pt-14 pb-10 border-t border-white/[0.07]">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-[1.5fr_repeat(4,1fr)] gap-10 mb-14">

          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center mb-3">
            <img src={boomLogo} alt="Logo" height={50} width={50} />
              <span className="text-sm font-bold text-white">Boom AI</span>
            </div>
            <p className="text-[13px] text-white/25 leading-relaxed mb-4 max-w-[200px]">
              The student retention platform built for advisors.
            </p>
            <div className="text-xs text-white/20">© 2026 Boom AI, Inc.</div>
          </div>

          {COLS.map(col => (
            <div key={col.title}>
              <div className="text-[11px] text-white/25 font-semibold uppercase tracking-[1px] mb-4">
                {col.title}
              </div>
              <div className="flex flex-col gap-2.5">
                {col.links.map(link => (
                  <a
                    key={link}
                    href="#"
                    className="text-[13px] text-white/35 hover:text-white transition-colors duration-150"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="pt-6 border-t border-white/[0.07] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="text-xs text-white/20">
            FERPA Compliant · SOC 2 Type II · ADA Accessible
          </div>
          <div className="flex gap-4">
            {['Twitter', 'LinkedIn', 'GitHub'].map(s => (
              <a
                key={s}
                href="#"
                className="text-xs text-white/25 hover:text-white transition-colors duration-150"
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
