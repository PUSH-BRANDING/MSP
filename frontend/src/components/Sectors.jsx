import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'
import hospitalityImg from '../assets/project-sector/hospitality.jpg'
import luxuryResidentialImg from '../assets/project-sector/Luxury Residential.jpg'
import commercialImg from '../assets/project-sector/commercial offices.png'
import gigaImg from '../assets/project-sector/Giga 2.jpg'

const SECTOR_IMAGES = {
  Hospitality: hospitalityImg,
  الضيافة: hospitalityImg,
  'Luxury Residential': luxuryResidentialImg,
  'السكني الفاخر': luxuryResidentialImg,
  Commercial: commercialImg,
  التجاري: commercialImg,
  'Giga-Projects': gigaImg,
  'المشاريع الكبرى': gigaImg,
}
const SECTOR_IMAGE_LIST = [hospitalityImg, luxuryResidentialImg, commercialImg, gigaImg]

export default function Sectors() {
  const [a, setA] = useState(0)
  const { c, t } = useLanguage()

  const activeIndex = a < c.sectors.length ? a : 0
  const activeSector = c.sectors[activeIndex] || c.sectors[0]
  const activeImg = (activeSector && SECTOR_IMAGES[activeSector[0]]) || SECTOR_IMAGE_LIST[activeIndex]

  return (
    <section className="relative z-10 border-y border-[#E2E2E2] bg-[#F2F2F2] py-20 text-[#555555] md:py-28">
      <div className="wrap grid gap-10 md:grid-cols-[1fr_1fr]">
        <div>
          <h2 className="mb-8 text-4xl font-light text-[#000000] md:text-5xl">{t('homeSectorsTitle')}</h2>
          <ul>
            {c.sectors.map(([heading, desc], i) => (
              <li
                key={heading}
                onMouseEnter={() => setA(i)}
                onFocus={() => setA(i)}
                tabIndex={0}
                className={`cursor-pointer border-t py-5 transition-all ${i === activeIndex ? 'border-[#9A7A3F] opacity-100' : 'border-[#E2E2E2] opacity-60 hover:opacity-90'}`}
              >
                <h3 className={`text-2xl font-light md:text-3xl ${i === activeIndex ? 'text-[#9A7A3F]' : 'text-[#000000]'}`}>{heading}</h3>
                <p className="mt-1 text-sm text-[#555555]">{desc}</p>
              </li>
            ))}
          </ul>
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="aspect-[4/3] self-center overflow-hidden border border-[#E2E2E2] bg-[#FFFFFF]"
          >
            <img
              src={activeImg}
              alt={activeSector ? activeSector[0] : ''}
              className="h-full w-full object-cover"
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
