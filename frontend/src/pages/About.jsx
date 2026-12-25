import { PageHead } from './_parts'
import { useLanguage } from '../context/LanguageContext'

export default function About() {
  const { c, t } = useLanguage()

  const vvc = [
    [t('lblVision'), t('visionItems')],
    [t('lblValues'), t('valuesItems')],
    [t('lblCapabilities'), t('capabilitiesItems')]
  ]

  return (
    <>
      <PageHead
        crumb={t('aboutCrumb')}
        path="/about"
        title={t('aboutHeadTitle')}
        intro={t('aboutHeadIntro')}
      />
      <section className="bg-[#FFFFFF] py-20">
        <div className="wrap grid gap-10 md:grid-cols-2">
          <div className="ph aspect-square whitespace-pre-line">
            {t('aboutImgPh')}
          </div>
          <div className="space-y-4 text-[#555555]">
            <h2 className="text-3xl font-light text-[#000000] md:text-4xl">{t('aboutGapTitle')}</h2>
            <p>{t('aboutGapP1')}</p>
            <p>{t('aboutGapP2')}</p>
            <p>{t('aboutGapP3')}</p>
          </div>
        </div>
      </section>
      <section className="border-y border-[#E2E2E2] bg-[#F2F2F2] py-16">
        <div className="wrap">
          <h2 className="mb-8 text-3xl font-light text-[#000000]">{t('aboutVvcTitle')}</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {vvc.map(([heading, items]) => (
              <div key={heading} className="border border-[#E2E2E2] border-t-2 border-t-[#9A7A3F] bg-[#FFFFFF] p-6">
                <h3 className="mb-3 text-lg font-semibold text-[#000000]">{heading}</h3>
                <ul className="space-y-1.5 text-sm text-[#555555]">
                  {items.map(x => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#FFFFFF] py-16">
        <div className="wrap">
          <h2 className="mb-8 text-3xl font-light text-[#000000]">{t('threeCitiesTitle')}</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {c.offices.map(([city, addr]) => (
              <div key={city} className="border border-[#E2E2E2] bg-[#FFFFFF]">
                <div className="ph h-36 border-0">{t('cityImgPh')}</div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-[#000000]">{city}</h3>
                  <p className="text-sm text-[#555555]">{addr}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
