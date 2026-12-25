import { MessageSquare } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

export default function Philosophy() {
  const { c, t } = useLanguage()

  return (
    <section className="relative z-10 bg-[#FFFFFF] py-20 md:py-28">
      <div className="wrap grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="text-4xl font-light text-[#000000] md:text-5xl">{t('philosophyTitle')}</h2>
          <p className="mt-5 max-w-md text-[#555555]">{t('philosophySub')}</p>
          <Link to="/contact" className="btn btn-dark mt-8">
            <MessageSquare size={16} />
            {t('discussProject')}
          </Link>
        </div>
        <ul className="grid gap-6 sm:grid-cols-2">
          {c.why.map(w => (
            <li key={w} className="border-t border-[#E2E2E2] pt-4 text-sm leading-relaxed text-[#555555]">
              {w}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
