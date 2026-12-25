import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'

function Card({ p }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%'])

  return (
    <article ref={ref} className="mb-4 md:mb-10">
      <div className="relative h-[80vh] overflow-hidden rounded-2xl border border-[#E2E2E2] bg-[#000000] md:h-[100dvh]">
        <motion.div
          style={{ y }}
          className="absolute inset-x-0 -top-[15%] flex h-[130%] transform-gpu items-center justify-center bg-gradient-to-b from-[#1a1a1a] to-[#000000] text-xs font-semibold text-[#BDBDBD] will-change-transform"
        >
          {p.label}
        </motion.div>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#000000]/90 via-[#000000]/45 to-transparent p-6 text-[#FFFFFF] md:p-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#C9A464]">{p.sector}</p>
          <h3 className="mt-1 text-3xl font-light text-[#FFFFFF] md:text-5xl">{p.name}</h3>
          <p className="mt-1 text-sm text-[#BDBDBD]">{p.meta}</p>
        </div>
      </div>
    </article>
  )
}

export default function Work({ items }) {
  const { c } = useLanguage()
  const displayItems = items || c.projects

  return (
    <div className="wrap relative z-10">
      {displayItems.map((p, i) => (
        <Card key={i} p={p} />
      ))}
    </div>
  )
}
