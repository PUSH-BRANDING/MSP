import {
  Armchair,
  ClipboardCheck,
  DraftingCompass,
  PackageCheck,
  PencilRuler,
  Wrench,
} from 'lucide-react'
import { PageHead } from './_parts'
import Process from '../components/Process'
import { useLanguage } from '../context/LanguageContext'

const SERVICE_DETAIL_ICONS = [
  PencilRuler,
  DraftingCompass,
  PackageCheck,
  Wrench,
  ClipboardCheck,
  Armchair,
]

export default function Services() {
  const { c, t, isAr } = useLanguage()

  return (
    <>
      <PageHead
        crumb={t('servicesCrumb')}
        path="/services"
        title={t('servicesTitle')}
        intro={t('servicesIntro')}
      />
      <section className="bg-[#FFFFFF] py-16">
        <div className="wrap grid gap-4 md:grid-cols-3">
          {c.serviceDetail.map(([title, desc, list], i) => {
            const Icon = SERVICE_DETAIL_ICONS[i] || PencilRuler
            return (
              <div key={title} className="border border-[#E2E2E2] border-t-2 border-t-[#9A7A3F] bg-[#FFFFFF] p-6">
                <div className="mb-3 text-[#9A7A3F]">
                  <Icon size={30} strokeWidth={1.4} aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-[#000000]">{title}</h3>
                <p className="mt-2 text-sm text-[#555555]">{desc}</p>
                <ul className={`mt-4 list-disc space-y-1 text-sm text-[#555555] marker:text-[#9A7A3F] ${isAr ? 'mr-4 pr-1 list-inside' : 'pl-4'}`}>
                  {list.map(x => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </section>
      <Process steps={c.enquiryProcess} title={t('servicesProcessTitle')} />
    </>
  )
}
