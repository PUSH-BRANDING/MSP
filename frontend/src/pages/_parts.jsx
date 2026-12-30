import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import SEO from '../components/SEO'
import { breadcrumb } from '../utils/seoSchemas'
import { useLanguage } from '../context/LanguageContext'
import riyadhImg from '../assets/City-Image/m1.png'
import jeddahImg from '../assets/City-Image/city-jeddah-BN8JJjzK.jpg'
import dammamImg from '../assets/City-Image/Dammam Corniche at Golden Hour.png'

const CITY_IMAGES = {
  Riyadh: riyadhImg,
  الرياض: riyadhImg,
  Jeddah: jeddahImg,
  جدة: jeddahImg,
  Dammam: dammamImg,
  الدمام: dammamImg,
}
const CITY_IMAGE_LIST = [riyadhImg, jeddahImg, dammamImg]

export const PageHead = ({ crumb, path, title, intro, seoDesc }) => {
  const { t } = useLanguage()
  const homeLabel = t('home')

  return (
    <>
      <SEO title={crumb} path={path} description={seoDesc || intro} schema={[breadcrumb([[homeLabel, '/'], [crumb, path]])]} />
      <section className="border-b border-[#E2E2E2] bg-[#F2F2F2] pb-14 pt-36 md:pt-48">
        <div className="wrap">
          <p className="mb-3 text-xs font-semibold text-[#555555]">
            <Link className="text-[#9A7A3F] underline underline-offset-4" to="/">{homeLabel}</Link> / {crumb}
          </p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl text-4xl font-light text-[#000000] md:text-6xl">
            {title}
          </motion.h1>
          <p className="mt-5 max-w-xl text-[#555555]">{intro}</p>
        </div>
      </section>
    </>
  )
}

export const Tags = ({ items }) => (
  <div className="mt-3 flex flex-wrap gap-2">
    {items.map(tag => (
      <span key={tag} className="border border-[#E2E2E2] bg-[#F2F2F2] px-2.5 py-1 text-xs font-semibold text-[#555555]">
        {tag}
      </span>
    ))}
  </div>
)

export const CityCards = ({ offices }) => (
  <div className="grid gap-6 md:grid-cols-3">
    {offices.map(([city, addr], i) => (
      <div key={city} className="group overflow-hidden border border-[#E2E2E2] bg-[#FFFFFF]">
        <div className="h-64 overflow-hidden bg-[#F2F2F2] sm:h-72">
          <img
            src={CITY_IMAGES[city] || CITY_IMAGE_LIST[i]}
            alt={city}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="p-6">
          <h3 className="text-xl font-semibold text-[#000000]">{city}</h3>
          {addr && <p className="mt-1 text-sm text-[#555555]">{addr}</p>}
        </div>
      </div>
    ))}
  </div>
)
