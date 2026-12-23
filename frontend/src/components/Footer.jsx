import { Link } from 'react-router-dom'
import { FileText, Linkedin, MessageCircle } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { LangToggle } from './Navbar'
import { BrokenCircleDivider, LabelBar, SectionLabel } from './BrandMotifs'
import fullLogoLight from '../assets/msp-full-logo-light.png'

const Col = ({ t, items }) => (
  <div>
    <LabelBar dark className="mb-2.5" />
    <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#C9A464]">{t}</h4>
    <ul className="space-y-2.5 text-sm text-[#BDBDBD]">
      {items.map(([l, to]) => (
        <li key={l}>
          <Link className="transition-colors hover:text-[#FFFFFF]" to={to}>{l}</Link>
        </li>
      ))}
    </ul>
  </div>
)

export default function Footer() {
  const { c, t, isAr } = useLanguage()

  const lightingItems = c.solutions.map(s => [s[0], '/lighting-solutions'])
  const serviceItems = c.serviceDetail.map(s => [s[0], '/services'])
  const companyItems = [
    [t('linkAbout'), '/about'],
    [t('linkProjects'), '/projects'],
    [t('linkBrands'), '/brands'],
    [t('linkContact'), '/contact'],
    [t('requestQuote'), '/contact']
  ]

  return (
    <footer className="relative z-10 bg-[#000000] text-[#FFFFFF]">
      <div className="border-b border-white/15">
        <div className="wrap flex flex-col justify-between gap-6 py-12 md:flex-row md:items-center">
          <div>
            <SectionLabel dark>{t('footerPlanning')}</SectionLabel>
            <h3 className="mt-2 text-2xl font-light text-[#FFFFFF] md:text-3xl">{t('footerDiscuss')}</h3>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="btn btn-white">
              <FileText size={16} />
              {t('requestQuote')}
            </Link>
            <a href={c.contact.wa} className="btn btn-line-white">
              <MessageCircle size={16} />
              {t('footerWhatsapp')}
            </a>
          </div>
        </div>
      </div>
      <div className="wrap py-14">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_2.7fr]">
          <div>
            <img
              src={fullLogoLight}
              alt="Modern Specialties for Projects (MSP)"
              className="h-auto w-44 object-contain sm:w-48"
            />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#BDBDBD]">
              {t('footerAbout')}
            </p>
            <div className="mt-5 flex items-center gap-3">
              <LangToggle dark />
              <a aria-label="LinkedIn" href="#" className="border border-white/25 p-2 text-[#C9A464] transition-colors hover:border-[#C9A464] hover:text-[#FFFFFF]">
                <Linkedin size={16} />
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <Col t={t('colLighting')} items={lightingItems} />
            <Col t={t('colServices')} items={serviceItems} />
            <Col t={t('colCompany')} items={companyItems} />
            <div>
              <LabelBar dark className="mb-2.5" />
              <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#C9A464]">{t('colContact')}</h4>
              <ul className="space-y-2.5 text-sm text-[#BDBDBD]">
                <li dir="ltr" className={isAr ? 'text-right' : ''}>{c.contact.phone}</li>
                <li><a href={c.contact.wa} className="transition-colors hover:text-[#FFFFFF]">{isAr ? 'واتساب' : 'WhatsApp'}</a></li>
                <li><a href={'mailto:' + c.contact.email} className="transition-colors hover:text-[#FFFFFF]">{c.contact.email}</a></li>
                <li>{c.contact.hours}</li>
              </ul>
            </div>
          </div>
        </div>
        <BrokenCircleDivider dark className="mt-10" />
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {c.offices.map(([city, addr]) => (
            <div key={city}>
              <div className="font-display font-semibold text-[#FFFFFF]">{city}</div>
              <div className="mt-1 text-sm text-[#BDBDBD]">{addr}</div>
            </div>
          ))}
        </div>
        <div className="mt-8 border-t border-white/15 pt-6 text-sm text-[#BDBDBD]">
          <span className={`font-semibold text-[#FFFFFF] ${isAr ? 'ml-4' : 'mr-4'}`}>{t('footerSectorsLabel')}</span>
          {c.sectors.map(s => (
            <span key={s[0]} className={`inline-block ${isAr ? 'ml-5' : 'mr-5'}`}>{s[0]}</span>
          ))}
        </div>
        <div className="mt-6 flex flex-col justify-between gap-3 border-t border-white/15 pt-6 text-xs text-[#BDBDBD] md:flex-row">
          <span>{t('footerCopyright')}</span>
          <span className="flex gap-5 underline decoration-[#C9A464]/60 underline-offset-4">
            <Link className="transition-colors hover:text-[#FFFFFF]" to="/privacy">{t('privacyPolicy')}</Link>
            <Link className="transition-colors hover:text-[#FFFFFF]" to="/terms">{t('termsOfUse')}</Link>
            <Link className="transition-colors hover:text-[#FFFFFF]" to="/sitemap">{t('sitemap')}</Link>
          </span>
        </div>
      </div>
    </footer>
  )
}
