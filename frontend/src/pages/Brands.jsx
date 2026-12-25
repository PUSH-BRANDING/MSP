import { ExternalLink, FileText } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHead } from './_parts'
import { useLanguage } from '../context/LanguageContext'
import mspLogo from '../assets/msp-logo-english-nav.png'

const logoFiles = import.meta.glob('../assets/brandlogos/*', { eager: true, import: 'default' })
const getLogo = (filename) => (filename ? logoFiles[`../assets/brandlogos/${filename}`] : null)

const BRANDS = [
  { name: 'Platek', url: 'https://www.platek.eu', logo: getLogo('platek.png') },
  { name: 'Cariboni', url: 'https://caribonigroup.com', logo: null },
  { name: 'Unonovosette', url: 'https://www.unonovesette.com', logo: getLogo('unonovesette.png') },
  { name: 'Flexa', url: 'https://www.flexalighting.com', logo: getLogo('flexa.svg') },
  { name: 'LND Landa', url: 'https://www.landa.it', logo: getLogo('lnd-landa.png') },
  { name: 'Lumen Pulse', url: 'https://www.lumenpulse.com', logo: getLogo('lumen-pulse.svg') },
  { name: 'Delta Lighting', url: 'https://www.deltalight.com', logo: getLogo('delta-lighting.svg') },
  { name: 'Prolicht', url: 'https://www.prolicht.at', logo: getLogo('prolicht.svg') },
  { name: 'Intra Lighting', url: 'https://www.intra-lighting.com', logo: null },
  { name: 'Idealux', url: 'https://www.ideal-lux.com', logo: getLogo('idealux.svg') },
  { name: 'Lucio', url: 'https://www.lucio-international.com', logo: getLogo('lucio.png') },
  { name: 'Oriluce', url: 'https://www.oriluce.com/', logo: getLogo('oriluce.png') },
  { name: 'Nexia', url: 'https://www.nexia.es', logo: getLogo('nexia.svg') },
  { name: 'Signify / Philips', url: 'https://www.signify.com', logo: getLogo('signify-philips.svg') },
  { name: 'Jisu', url: 'https://www.jisoiluminacion.com', logo: getLogo('jisu.svg') },
  { name: 'Redo', url: 'https://redogroup.com', logo: null },
  { name: 'Arilux', url: 'https://redogroup.com', logo: null },
  { name: 'WAW Collection', url: 'https://www.waw-collection.com/', logo: getLogo('waw-collection.png') },
  { name: 'Vibia', url: 'https://www.vibia.com', logo: getLogo('vibia.svg') },
  { name: 'Lods', url: 'https://www.lodes.com', logo: getLogo('lods.svg') },
  { name: 'Bover', url: 'https://www.bover.es', logo: getLogo('bover.svg') },
  { name: 'Orient House UAE', url: 'https://www.gulfleads.ae/company/orient-house-26b262', logo: null },
  { name: 'LEDVANCE', url: 'https://www.ledvance.com', logo: getLogo('ledvance.svg') },
  { name: 'OSRAM', url: 'https://www.osram.com', logo: getLogo('osram.png') },
  { name: 'KGP Electronics', url: 'https://www.kgp-electronics.de', logo: null },
  { name: 'Vossloh-Schwabe', url: 'https://www.vossloh-schwabe.com', logo: getLogo('vossloh-schwabe.svg') },
  { name: 'Mean Well', url: 'https://www.meanwell.com', logo: getLogo('mean-well.png') },
  { name: 'MK', url: 'https://www.mkelectric.com', logo: getLogo('mk.jpg') },
  { name: 'Legrand', url: 'https://www.legrand.com', logo: getLogo('legrand.png') },
  { name: 'Technoware', url: 'https://www.teknoware.com', logo: getLogo('technoware.svg') },
  { name: 'MSP Lighting', url: null, logo: mspLogo },
  { name: 'VMAR', url: null, logo: null },
  { name: 'TM Technology', url: null, logo: null },
]

function BrandCard({ brand }) {
  const content = (
    <>
      <div className="flex h-28 items-center justify-center bg-[#F2F2F2] p-5">
        {brand.logo ? (
          <img
            src={brand.logo}
            alt={brand.name}
            loading="lazy"
            className="max-h-14 w-auto max-w-[82%] object-contain"
          />
        ) : (
          <span className="text-center font-display text-sm font-semibold uppercase tracking-[0.14em] text-[#555555]">
            {brand.name}
          </span>
        )}
      </div>
      <div className="flex items-center justify-between gap-2 bg-[#FFFFFF] p-4">
        <h3 className="font-semibold text-[#000000]">{brand.name}</h3>
        {brand.url && (
          <ExternalLink
            size={14}
            aria-hidden="true"
            className="shrink-0 text-[#9A7A3F] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        )}
      </div>
    </>
  )

  if (brand.url) {
    return (
      <a
        href={brand.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${brand.name} website`}
        className="group block border border-[#E2E2E2] bg-[#FFFFFF] transition-colors hover:border-[#9A7A3F]"
      >
        {content}
      </a>
    )
  }

  return (
    <div className="border border-[#E2E2E2] bg-[#FFFFFF]">
      {content}
    </div>
  )
}

export default function Brands() {
  const { t } = useLanguage()

  return (
    <>
      <PageHead
        crumb={t('brandsCrumb')}
        path="/brands"
        title={t('brandsTitle')}
        intro={t('brandsIntro')}
      />
      <section className="bg-[#FFFFFF] py-16">
        <div className="wrap">
          <div className="flex items-center justify-end border-b border-[#E2E2E2] pb-4">
            <span className="text-sm font-semibold text-[#555555]">{t('brandsCount')}</span>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {BRANDS.map((brand) => (
              <BrandCard key={brand.name} brand={brand} />
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-[#E2E2E2] bg-[#F2F2F2] py-14">
        <div className="wrap flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-light text-[#000000]">{t('brandsCtaTitle')}</h2>
            <p className="mt-2 text-[#555555]">{t('brandsCtaSub')}</p>
          </div>
          <Link to="/contact" className="btn btn-dark">
            <FileText size={16} />
            {t('requestQuote')}
          </Link>
        </div>
      </section>
    </>
  )
}
