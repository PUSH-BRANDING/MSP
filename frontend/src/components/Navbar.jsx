import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { FileText, Menu, X } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import logoEnglish from '../assets/msp-logo-english-nav.png'

export function LangToggle({ dark = false }) {
  const { lang, setLang, isAr } = useLanguage()
  const on = dark ? 'bg-[#FFFFFF] text-[#000000]' : 'bg-[#000000] text-[#FFFFFF]'
  const off = dark ? 'text-[#BDBDBD] hover:text-[#FFFFFF]' : 'text-[#555555] hover:text-[#000000]'
  const border = dark ? 'border-white/30' : 'border-[#E2E2E2]'
  return (
    <div className={`inline-flex overflow-hidden rounded-full border text-xs font-semibold ${border}`} role="group" aria-label={isAr ? 'اللغة' : 'Language'}>
      <button onClick={() => setLang('en')} aria-pressed={!isAr} className={`px-3 py-1.5 transition-colors ${!isAr ? on : off}`}>EN</button>
      <button onClick={() => setLang('ar')} aria-pressed={isAr} className={`px-3 py-1.5 transition-colors ${isAr ? on : off}`}>العربية</button>
    </div>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const { pathname } = useLocation()
  const { c, t } = useLanguage()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 24)
    f()
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="hidden bg-[#000000] text-[11px] text-[#BDBDBD] md:block">
        <div className="wrap flex justify-between py-1.5">
          <div className="flex gap-6">
            <span>{c.contact.phone}</span>
            <span>{c.contact.email}</span>
            <span>{c.contact.hours}</span>
          </div>
          <span className="text-[#C9A464]">{t('cities')}</span>
        </div>
      </div>
      <div className={`border-b border-[#E2E2E2] transition-all duration-300 ${solid ? 'bg-[#FFFFFF]/95 backdrop-blur-xl' : 'bg-[#FFFFFF]/80 backdrop-blur-md'}`}>
        <div className="wrap flex h-16 items-center justify-between gap-6">
          <Link to="/" onClick={() => setOpen(false)} aria-label="MSP home" className="flex shrink-0 items-center">
            <img src={logoEnglish} alt="Modern Specialties for Projects" className="h-9 w-auto object-contain md:h-10" />
          </Link>
          <nav className="hidden gap-6 text-[13px] lg:flex">
            {c.nav.map(([l, to]) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) => `border-b-2 pb-1 transition-colors ${isActive ? 'border-[#9A7A3F] font-semibold text-[#000000]' : 'border-transparent text-[#555555] hover:text-[#000000]'}`}
              >
                {l}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <div className="hidden md:block"><LangToggle /></div>
            <Link to="/contact" className="btn btn-dark hidden !py-2.5 md:inline-flex">
              <FileText size={15} />
              {t('requestQuote')}
            </Link>
            <button className="text-[#000000] lg:hidden" onClick={() => setOpen(o => !o)} aria-label={t('menu')} aria-expanded={open}>
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto border-t border-[#E2E2E2] bg-[#FFFFFF] pb-8 text-[#000000] lg:hidden"
          >
            <nav className="wrap flex flex-col pt-6">
              {c.nav.map(([l, to]) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) => `border-b border-[#E2E2E2] py-4 font-display text-2xl transition-colors ${isActive ? 'font-semibold text-[#9A7A3F]' : 'font-light text-[#000000] active:opacity-70'}`}
                >
                  {l}
                </NavLink>
              ))}
              <div className="mt-6 flex items-center gap-4">
                <Link to="/contact" onClick={() => setOpen(false)} className="btn btn-dark">
                  <FileText size={16} />
                  {t('requestQuote')}
                </Link>
                <LangToggle />
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
