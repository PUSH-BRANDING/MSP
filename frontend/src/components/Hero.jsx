import { useRef } from 'react'
import { Compass, FileText } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import InsideOut from './InsideOut'
import { SectionLabel } from './BrandMotifs'
import { useLanguage } from '../context/LanguageContext'
import heroImage from '../assets/Hero Image_Homepage.png'

export default function Hero() {
  const { t } = useLanguage()
  const reduceMotion = useReducedMotion()
  const stageRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  })

  const headlineY = useTransform(scrollYProgress, [0.05, 0.6], [reduceMotion ? 0 : 120, 0])
  const detailsY = useTransform(scrollYProgress, [0.12, 0.62], [reduceMotion ? 0 : 32, 0])
  const detailsOpacity = useTransform(scrollYProgress, [0.12, 0.58], [reduceMotion ? 1 : 0, 1])

  const stats = [
    [t('statEstablished'), t('statEstablishedVal')],
    [t('statOffices'), t('statOfficesVal')],
    [t('statPartners'), t('statPartnersVal')],
    [t('statScope'), t('statScopeVal')]
  ]

  return (
    <section className="relative z-10 bg-[#000000] text-white [overflow-x:clip]">
      <div ref={stageRef} className="relative min-h-[175dvh]">
        <div className="sticky top-0 flex h-[100dvh] w-full flex-col justify-end overflow-hidden pb-12 pt-32 md:pb-20 md:pt-44">
          <img
            src={heroImage}
            alt={t('heroImageLabel')}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/45 to-black/90"
          />
          <div className="wrap relative z-10">
            <div className="max-w-3xl">
              <motion.div style={{ y: headlineY }} className="will-change-transform">
                <SectionLabel dark className="mb-5">{t('heroTagline')}</SectionLabel>
                <h1 className="text-4xl font-light leading-[1.08] text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.45)] sm:text-5xl md:text-6xl xl:text-7xl">
                  <InsideOut text={t('heroLine1')} as="span" />
                  <br />
                  <InsideOut text={t('heroLine2')} />
                  <br />
                  <InsideOut text={t('heroLine3')} />
                </h1>
              </motion.div>
              <motion.div
                style={{ y: detailsY, opacity: detailsOpacity }}
                className="will-change-transform"
              >
                <p className="mt-6 max-w-lg text-base leading-relaxed text-white/90 drop-shadow-[0_1px_8px_rgba(0,0,0,0.45)]">
                  {t('heroSub')}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link to="/contact" className="btn btn-white">
                    <FileText size={16} />
                    {t('requestQuote')}
                  </Link>
                  <Link to="/projects" className="btn btn-line-white">
                    <Compass size={16} />
                    {t('exploreProjects')}
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
      <div className="relative z-10 border-y border-white/15 bg-black/90 backdrop-blur-md">
        <dl className="wrap grid grid-cols-2 gap-6 py-6 md:grid-cols-4">
          {stats.map(([k, v]) => (
            <div key={k}>
              <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-[#C9A464]">{k}</dt>
              <dd className="mt-1 font-display text-lg font-semibold leading-snug text-white">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
