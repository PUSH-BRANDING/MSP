import { MessageCircle } from 'lucide-react'
import { CityCards, PageHead } from './_parts'
import ContactForm from '../components/Contact'
import { useLanguage } from '../context/LanguageContext'

export default function Contact() {
  const { c, t } = useLanguage()

  const contactDetails = [
    [t('lblPhone'), c.contact.phone, true],
    [t('lblEmail'), c.contact.email, false],
    [t('lblHours'), t('valHours'), false]
  ]

  return (
    <>
      <PageHead
        crumb={t('linkContact')}
        path="/contact"
        title={t('contactPageTitle')}
        intro={t('contactPageIntro')}
      />
      <section className="bg-[#FFFFFF] py-16">
        <div className="wrap grid items-start gap-8 lg:grid-cols-[1.4fr_1fr]">
          <ContactForm />
          <div className="border border-[#E2E2E2] border-t-2 border-t-[#9A7A3F] bg-[#F2F2F2] p-6">
            <h2 className="mb-4 text-lg font-semibold text-[#000000]">{t('talkToTeam')}</h2>
            {contactDetails.map(([k, v, isDirLtr]) => (
              <div key={k} className="mb-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#9A7A3F]">{k}</div>
                <div className="font-display font-semibold text-[#000000]" dir={isDirLtr ? 'ltr' : undefined}>
                  {v}
                </div>
              </div>
            ))}
            <a href={c.contact.wa} className="btn btn-dark mt-2 w-full">
              <MessageCircle size={16} />
              {t('btnChatWa')}
            </a>
          </div>
        </div>
      </section>
      <section className="border-t border-[#E2E2E2] bg-[#F2F2F2] py-14">
        <div className="wrap">
          <h2 className="mb-6 text-xs font-semibold uppercase tracking-wider text-[#9A7A3F]">{t('ourOffices')}</h2>
          <CityCards offices={c.offices} />
        </div>
      </section>
    </>
  )
}
