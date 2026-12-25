import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import SEO from '../components/SEO'
import { breadcrumb } from '../utils/seoSchemas'
import { useLanguage } from '../context/LanguageContext'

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
