import { useState } from 'react'
import { Building2, Home, Hotel, Landmark, LayoutGrid, MessageSquare } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHead } from './_parts'
import { useLanguage } from '../context/LanguageContext'
import intercontinentalLogo from '../assets/client logo/01-intercontinental.png'
import alulaLogo from '../assets/client logo/02-royal-commission-for-alula.png'
import redSeaLogo from '../assets/client logo/03-red-sea-global.png'
import kaecLogo from '../assets/client logo/04-kaec.png'
import qiddiyaLogo from '../assets/client logo/05-qiddiya-city.png'
import cultureLogo from '../assets/client logo/06-ministry-of-culture.png'
import diriyahLogo from '../assets/client logo/07-diriyah-company.png'
import ksuLogo from '../assets/client logo/08-king-saud-university.png'
import jllLogo from '../assets/client logo/09-jll.png'
import riyadhMetroLogo from '../assets/client logo/10-riyadh-metro.png'

const CLIENT_LOGOS = [
  { name: 'InterContinental', src: intercontinentalLogo },
  { name: 'Royal Commission for AlUla', src: alulaLogo },
  { name: 'Red Sea Global', src: redSeaLogo },
  { name: 'KAEC', src: kaecLogo },
  { name: 'Qiddiya City', src: qiddiyaLogo },
  { name: 'Ministry of Culture', src: cultureLogo },
  { name: 'Diriyah Company', src: diriyahLogo },
  { name: 'King Saud University', src: ksuLogo },
  { name: 'JLL', src: jllLogo },
  { name: 'Riyadh Metro', src: riyadhMetroLogo },
]

const filters = [
  ['filterAll', LayoutGrid],
  ['filterHospitality', Hotel],
  ['filterResidential', Home],
  ['filterCommercial', Building2],
  ['filterDevelopments', Landmark],
]

export default function Ideas() {
  const { c, t } = useLanguage()
  const [activeKey, setActiveKey] = useState('filterAll')
  const items = [...c.projects, ...c.projects]

  const featuredMeta = [
    [t('lblClient'), t('valClient')],
    [t('lblLocation'), t('valLocation')],
    [t('lblScope'), t('valScope')],
    [t('lblBrands'), t('valBrands')],
    [t('lblYear'), t('valYear')]
  ]

  return (
    <>
      <PageHead
        crumb={t('projectsCrumb')}
        path="/projects"
        title={t('projectsTitle')}
        intro={t('projectsIntro')}
      />
      <section className="bg-[#FFFFFF] py-16">
        <div className="wrap">
          <div className="grid border border-[#E2E2E2] bg-[#F2F2F2] md:grid-cols-[1.2fr_1fr]">
            <div className="ph min-h-[300px] border-0 whitespace-pre-line">
              {t('featuredPhotoPh')}
            </div>
            <div className="bg-[#FFFFFF] p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9A7A3F]">{t('featuredBadge')}</p>
              <h2 className="mt-2 text-3xl font-light text-[#000000]">{t('featuredName')}</h2>
              <p className="mt-3 text-sm text-[#555555]">{t('featuredDesc')}</p>
              <dl className="mt-5 grid grid-cols-[80px_1fr] gap-2 text-sm">
                {featuredMeta.map(([k, v]) => [
                  <dt key={k} className="text-[#555555]">{k}</dt>,
                  <dd key={k + 'v'} className="font-semibold text-[#000000]">{v}</dd>
                ])}
              </dl>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap gap-2" role="tablist">
            {filters.map(([k, Icon]) => (
              <button
                key={k}
                role="tab"
                aria-selected={activeKey === k}
                onClick={() => setActiveKey(k)}
                className={`btn !py-2 ${activeKey === k ? 'btn-dark' : 'btn-line'}`}
              >
                <Icon size={14} />
                {t(k)}
              </button>
            ))}
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {items.map((p, i) => (
              <div key={i}>
                <div className="ph aspect-[4/3]">{p.label}</div>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#9A7A3F]">{p.sector}</p>
                <h3 className="text-lg font-semibold text-[#000000]">{p.name}</h3>
                <p className="text-sm text-[#555555]">{p.meta}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs text-[#555555]">{t('projectsDisclaimer')}</p>
        </div>
      </section>
      <section className="border-t border-[#E2E2E2] bg-[#F2F2F2] py-14">
        <div className="wrap">
          <h2 className="mb-6 text-xs font-semibold uppercase tracking-wider text-[#9A7A3F]">{t('clientsServedTitle')}</h2>
          <div dir="ltr" className="client-marquee relative overflow-hidden">
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#F2F2F2] to-transparent" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#F2F2F2] to-transparent" />
            <div className="client-marquee-track">
              {[0, 1].map((dup) => (
                <div key={dup} aria-hidden={dup === 1 || undefined} className="flex shrink-0 items-center gap-4 pr-4">
                  {CLIENT_LOGOS.map((client) => (
                    <div
                      key={`${dup}-${client.name}`}
                      className="flex h-24 w-48 shrink-0 items-center justify-center border border-[#E2E2E2] bg-[#FFFFFF] px-6 py-4 md:w-52"
                    >
                      <img
                        src={client.src}
                        alt={dup === 0 ? client.name : ''}
                        className="max-h-14 w-auto max-w-full object-contain"
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="mt-10 flex items-center justify-between border-t border-[#E2E2E2] pt-8">
            <h2 className="text-2xl font-light text-[#000000]">{t('haveProjectTitle')}</h2>
            <Link to="/contact" className="btn btn-dark">
              <MessageSquare size={16} />
              {t('discussProject')}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
