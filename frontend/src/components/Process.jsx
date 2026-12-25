import { motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'

export default function Process({ steps, title }) {
  const { c, t } = useLanguage()
  const displaySteps = steps || c.process
  const displayTitle = title || t('homeProcessTitle')

  return (
    <section className="relative z-10 border-y border-[#E2E2E2] bg-[#F2F2F2] py-20">
      <div className="wrap">
        <h2 className="max-w-2xl text-3xl font-light text-[#000000] md:text-5xl">{displayTitle}</h2>
        <ol className="mt-10 grid gap-4 md:grid-cols-5">
          {displaySteps.map(([stepTitle, d], i) => (
            <motion.li
              key={stepTitle}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="border border-[#E2E2E2] border-t-2 border-t-[#9A7A3F] bg-[#FFFFFF] p-5"
            >
              <span className="text-xs font-semibold text-[#9A7A3F]">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-2 text-lg font-semibold text-[#000000]">{stepTitle}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#555555]">{d}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
