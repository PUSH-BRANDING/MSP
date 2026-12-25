import { useState } from 'react'
import { Building2, Home, Hotel, Landmark, LayoutGrid, MessageSquare } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHead } from './_parts'
import { useLanguage } from '../context/LanguageContext'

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
          <div className="grid grid-cols-3 gap-3 md:grid-cols-6">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="flex h-16 items-center justify-center border border-[#E2E2E2] bg-[#FFFFFF] p-4 text-center text-xs font-semibold text-[#555555]">{t('clientLogoPh')}</div>
            ))}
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
