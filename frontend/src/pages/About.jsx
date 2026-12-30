import { useRef } from 'react'
import { ArrowLeft, ArrowRight, Award, Clock, Handshake, Receipt } from 'lucide-react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { CityCards, PageHead } from './_parts'
import InsideOut from '../components/InsideOut'
import { useLanguage } from '../context/LanguageContext'
import aboutBgImage from '../assets/About Section_Image.png'
import { visionContent } from '../data/wireframeContent'

const VALUE_ICONS = [Award, Receipt, Handshake, Clock]

export default function About() {
  const { c, t, isAr } = useLanguage()
  const v = visionContent[isAr ? 'ar' : 'en']
  const reduceMotion = useReducedMotion()
  const gapRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: gapRef,
    offset: ['start end', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], reduceMotion ? ['0%', '0%'] : ['-10%', '10%'])
  const textY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [55, -55])

  const gapParagraphs = [t('aboutGapP1'), t('aboutGapP2'), t('aboutGapP3')]

  return (
    <>
      <PageHead
        crumb={t('aboutCrumb')}
        path="/about"
        title={t('aboutHeadTitle')}
        intro={t('aboutHeadIntro')}
      />
      <section ref={gapRef} className="relative flex min-h-[75vh] items-center overflow-hidden bg-[#070E1A] py-24 text-white md:min-h-[85vh] md:py-32">
        <motion.div
          style={{ y: bgY }}
          className="absolute inset-x-0 -top-[12%] h-[124%] transform-gpu will-change-transform"
        >
          <img
            src={aboutBgImage}
            alt={t('aboutGapTitle')}
            className="h-full w-full object-cover object-left md:object-center"
          />
        </motion.div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30 md:bg-gradient-to-r md:from-transparent md:via-[#070E1A]/45 md:to-[#070E1A]/85"
        />
        <div dir="ltr" className="wrap relative z-10 flex justify-end">
          <motion.div
            dir={isAr ? 'rtl' : 'ltr'}
            style={{ y: textY }}
            className="w-full space-y-5 text-white will-change-transform md:w-1/2 md:pl-8"
          >
            <h2 className="text-3xl font-light leading-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] md:text-5xl">
              <InsideOut text={t('aboutGapTitle')} />
            </h2>
            {gapParagraphs.map((paragraph, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: 0.3 + i * 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="text-base leading-relaxed text-white/90 drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]"
              >
                {paragraph}
              </motion.p>
            ))}
          </motion.div>
        </div>
      </section>
      <section className="bg-[#F2F2F2] py-16 md:py-20">
        <div className="wrap">
          <h2 className="text-3xl font-light text-[#000000] md:text-5xl">{v.heading}</h2>
          <p className="mt-4 max-w-2xl text-base text-[#555555] md:text-lg">{v.sub}</p>
        </div>
      </section>
      <section className="bg-[#000000] py-20 text-[#FFFFFF] md:py-24">
        <div className="wrap">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C9A464]">{v.visionEyebrow}</p>
          <p className="mt-4 max-w-4xl text-2xl font-light leading-snug text-[#FFFFFF] md:text-4xl">{v.visionStatement}</p>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#BDBDBD] md:text-lg">{v.visionBody}</p>
        </div>
      </section>
      <section className="border-y border-[#E2E2E2] bg-[#F2F2F2] py-16 md:py-20">
        <div className="wrap">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A7A3F]">{v.valuesEyebrow}</p>
          <h2 className="mt-3 mb-10 text-3xl font-light text-[#000000] md:text-4xl">{v.valuesTitle}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {v.values.map(([title, desc], i) => {
              const Icon = VALUE_ICONS[i] || Award
              return (
                <div key={title} className="flex flex-col gap-4 border border-[#E2E2E2] border-t-2 border-t-[#9A7A3F] bg-[#FFFFFF] p-6">
                  <Icon size={28} strokeWidth={1.5} className="text-[#9A7A3F]" aria-hidden="true" />
                  <h3 className="text-lg font-semibold text-[#000000]">{title}</h3>
                  <p className="text-sm leading-relaxed text-[#555555]">{desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>
      <section className="border-b border-[#E2E2E2] bg-[#FFFFFF] py-16 md:py-20">
        <div className="wrap">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A7A3F]">{v.capabilitiesEyebrow}</p>
          <h2 className="mt-3 mb-10 text-3xl font-light text-[#000000] md:text-4xl">{v.capabilitiesTitle}</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {v.capabilities.map(([num, title, desc, outcome]) => (
              <div key={num} className="flex flex-col justify-between border border-[#E2E2E2] bg-[#F2F2F2] p-6 md:p-8">
                <div>
                  <span className="text-xs font-semibold tracking-wider text-[#9A7A3F]">{num}</span>
                  <h3 className="mt-2 text-xl font-semibold text-[#000000]">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#555555]">{desc}</p>
                </div>
                <div className="mt-6 border-t border-[#E2E2E2] pt-4">
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#9A7A3F]">{v.whatYouGet}</span>
                  <p className="mt-1 text-sm font-semibold text-[#000000]">{outcome}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-col justify-between gap-6 border border-[#E2E2E2] bg-[#F2F2F2] p-8 md:flex-row md:items-center">
            <div>
              <h3 className="text-2xl font-light text-[#000000]">{v.ctaTitle}</h3>
              <p className="mt-2 text-sm text-[#555555]">{v.ctaSub}</p>
            </div>
            <Link to="/contact" className="btn btn-dark shrink-0">
              {v.ctaBtn}
              {isAr ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
            </Link>
          </div>
        </div>
      </section>
      <section className="bg-[#FFFFFF] py-16">
        <div className="wrap">
          <h2 className="mb-8 text-3xl font-light text-[#000000]">{t('threeCitiesTitle')}</h2>
          <CityCards offices={c.offices} />
        </div>
      </section>
    </>
  )
}
