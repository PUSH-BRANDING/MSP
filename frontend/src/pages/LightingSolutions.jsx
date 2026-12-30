import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Award, FileText, MessageSquare } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHead } from './_parts'
import { useLanguage } from '../context/LanguageContext'
import architecturalImg from '../assets/lighting-solutions-image/!- Architecture lighting.png'
import decorativeImg from '../assets/lighting-solutions-image/2- decorative lights.png'
import outdoorImg from '../assets/lighting-solutions-image/3- Outdoor Lighting.jpg'
import specialistImg from '../assets/lighting-solutions-image/4- Specialist.jpg'
import controlsImg from '../assets/lighting-solutions-image/5 - lighting controls.png'

const SOLUTION_IMAGES = {
  'Architectural Lighting': architecturalImg,
  'الإضاءة المعمارية': architecturalImg,
  'Decorative Lighting': decorativeImg,
  'الإضاءة الديكورية': decorativeImg,
  'Outdoor Lighting': outdoorImg,
  'الإضاءة الخارجية': outdoorImg,
  'Specialist Lighting': specialistImg,
  'الإضاءة التخصصية': specialistImg,
  'Lighting Controls': controlsImg,
  'أنظمة التحكم بالإضاءة': controlsImg,
}

const SOLUTION_IMAGE_LIST = [
  architecturalImg,
  decorativeImg,
  outdoorImg,
  specialistImg,
  controlsImg,
]

function SolutionCard({ title, desc, imgSrc, index, quoteLabel }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%'])

  return (
    <article ref={ref} className="mb-6 last:mb-0 md:mb-10">
      <div className="relative flex min-h-[75vh] flex-col justify-end overflow-hidden rounded-2xl border border-[#E2E2E2] bg-[#000000] md:min-h-[92dvh]">
        <motion.div
          style={{ y }}
          className="absolute inset-x-0 -top-[15%] h-[130%] transform-gpu will-change-transform"
        >
          <img
            src={imgSrc}
            alt={title}
            loading={index === 0 ? 'eager' : 'lazy'}
            className="h-full w-full object-cover"
          />
        </motion.div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/70 to-black/30"
        />
        <div className="relative z-10 p-6 text-white md:p-12">
          <span className="text-xs font-semibold tracking-wider text-[#E2C285]">{String(index + 1).padStart(2, '0')}</span>
          <h2 className="mt-2 text-3xl font-normal text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] md:text-5xl">{title}</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.5)] md:text-base">{desc}</p>
          <Link to="/contact" className="btn btn-line-white mt-6">
            <FileText size={16} />
            {quoteLabel}
          </Link>
        </div>
      </div>
    </article>
  )
}

export default function LightingSolutions() {
  const { c, t } = useLanguage()

  return (
    <>
      <PageHead
        crumb={t('solutionsCrumb')}
        path="/lighting-solutions"
        title={t('solutionsTitle')}
        intro={t('solutionsIntro')}
      />
      <section className="bg-[#FFFFFF] py-12 md:py-16">
        <div className="wrap">
          {c.solutions.map(([title, desc], i) => (
            <SolutionCard
              key={title}
              title={title}
              desc={desc}
              imgSrc={SOLUTION_IMAGES[title] || SOLUTION_IMAGE_LIST[i]}
              index={i}
              quoteLabel={t('requestQuote')}
            />
          ))}
        </div>
      </section>
      <section className="border-t border-[#E2E2E2] bg-[#F2F2F2] py-14">
        <div className="wrap flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-light text-[#000000]">{t('solutionsSourcingTitle')}</h2>
            <p className="mt-2 max-w-xl text-[#555555]">{t('solutionsSourcingSub')}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="btn btn-dark">
              <MessageSquare size={16} />
              {t('discussProject')}
            </Link>
            <Link to="/brands" className="btn btn-line">
              <Award size={16} />
              {t('btnViewBrands')}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
