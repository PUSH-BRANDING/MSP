import { Link } from 'react-router-dom'
import { PageHead } from './_parts'
import { useLanguage } from '../context/LanguageContext'
import { privacyContent, termsContent } from '../data/wireframeContent'

export default function Legal({ kind = 'Privacy Policy', path = '/privacy' }) {
  const { c, t, isAr } = useLanguage()
  const langKey = isAr ? 'ar' : 'en'

  const title = kind === 'Privacy Policy'
    ? t('privacyPolicy')
    : kind === 'Terms of Use'
      ? t('termsOfUse')
      : kind === 'Sitemap'
        ? t('sitemap')
        : kind

  const doc = kind === 'Privacy Policy'
    ? privacyContent[langKey]
    : kind === 'Terms of Use'
      ? termsContent[langKey]
      : null

  const sitemapLinks = [
    ...c.nav,
    [t('privacyPolicy'), '/privacy'],
    [t('termsOfUse'), '/terms'],
  ]

  return (
    <>
      <PageHead
        crumb={title}
        path={path}
        title={title}
        intro={doc ? doc.intro : t('legalIntroPh')}
      />
      <section className="bg-[#FFFFFF] py-16 md:py-20">
        <div className="wrap max-w-4xl">
          {doc ? (
            <div className="space-y-12">
              {doc.sections.map((sec) => (
                <article key={sec.num} className="border-t border-[#E2E2E2] pt-8 first:border-t-0 first:pt-0">
                  <h2 className="mb-4 flex items-baseline gap-4 text-2xl font-semibold text-[#000000]">
                    <span className="min-w-[2.25rem] font-light text-[#9A7A3F]">{sec.num}</span>
                    <span>{sec.title}</span>
                  </h2>
                  <div className="space-y-3 text-base leading-relaxed text-[#555555]">
                    {sec.paragraphs?.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                    {sec.privacyLink && (
                      <p>
                        {sec.privacyLink.prefix}
                        <Link to="/privacy" className="font-semibold text-[#9A7A3F] underline underline-offset-4">
                          {sec.privacyLink.linkText}
                        </Link>
                        {sec.privacyLink.suffix}
                      </p>
                    )}
                    {sec.list && (
                      <ul className={`list-disc space-y-2 marker:text-[#9A7A3F] ${isAr ? 'pr-6' : 'pl-6'}`}>
                        {sec.list.map(([lead, body], idx) => (
                          <li key={idx}>
                            {lead && <strong className="font-semibold text-[#000000]">{lead} </strong>}
                            {body}
                          </li>
                        ))}
                      </ul>
                    )}
                    {sec.table && (
                      <div className="my-4 overflow-x-auto border border-[#E2E2E2]">
                        <table className="w-full border-collapse text-sm">
                          <thead>
                            <tr className="border-b border-[#E2E2E2] bg-[#F2F2F2]">
                              {sec.table.headers.map((h) => (
                                <th key={h} className="px-4 py-3 text-start font-semibold text-[#000000]">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {sec.table.rows.map((row, rIdx) => (
                              <tr key={rIdx} className="border-b border-[#E2E2E2] last:border-b-0">
                                {row.map((cell, cIdx) => (
                                  <td key={cIdx} className="px-4 py-3 align-top text-[#555555]">
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                    {sec.afterParagraphs?.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                    {sec.contact && (
                      <div className="border border-[#E2E2E2] border-t-2 border-t-[#9A7A3F] bg-[#F2F2F2] p-6 text-sm">
                        <p className="font-semibold text-[#000000]">{sec.contact.company}</p>
                        <p className="mt-1">{sec.contact.city}</p>
                        <p className="mt-3">
                          {sec.contact.emailLabel}{' '}
                          <a href={`mailto:${sec.contact.email}`} className="font-semibold text-[#9A7A3F] underline underline-offset-4">
                            {sec.contact.email}
                          </a>
                        </p>
                        <p className="mt-1">
                          {sec.contact.phoneLabel}{' '}
                          <a dir="ltr" href={`tel:${sec.contact.phone.replace(/\s+/g, '')}`} className="font-semibold text-[#000000]">
                            {sec.contact.phone}
                          </a>
                        </p>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <ul className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
              {sitemapLinks.map(([label, to]) => (
                <li key={to + label}>
                  <Link
                    to={to}
                    className="block border border-[#E2E2E2] bg-[#F2F2F2] p-4 text-sm font-semibold text-[#000000] transition-colors hover:border-[#9A7A3F] hover:text-[#9A7A3F]"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  )
}
