import { NAV_LINKS } from './constants'
import boomLogo from '../assets/boom-logo.png'

export default function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.07] backdrop-blur-xl bg-[rgba(8,8,8,0.85)]">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8  h-[60px] flex items-center justify-between">

        {/* Logo + links */}
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-1 justify-center">
            <div className='flex items-center'>
                 <img src={boomLogo} alt=""  height={50} width={50}/>
            </div>
            <span className="text-base font-bold text-white tracking-tight">Boom</span>
            <span className="text-[10px] font-semibold text-[#FF2D2D] bg-[#FF2D2D]/10 border border-[#FF2D2D]/20 rounded px-1.5 py-0.5 tracking-wide">
              AI
            </span>
          </div>

          <div className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map(link => (
              <a
                key={link}
                href="#"
                className="text-[13.5px] text-white/45 hover:text-white transition-colors duration-150"
              >
                {link}
              </a>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button className="hidden md:block text-[13.5px] text-white/45 hover:text-white transition-colors duration-150 px-3 py-1.5 rounded-lg">
            Sign in
          </button>
          <button className="text-[13.5px] font-semibold text-white bg-[#FF2D2D] hover:bg-[#CC1F1F] hover:-translate-y-px transition-all duration-150 rounded-lg px-4 py-[7px]">
            Request demo
          </button>
        </div>
      </div>
    </nav>
  )
}
