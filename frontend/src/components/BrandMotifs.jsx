export function SectionLabel({ children, dark = false, className = '' }) {
  return (
    <p className={`text-xs font-semibold uppercase tracking-[0.14em] ${dark ? 'text-[#C9A464]' : 'text-[#9A7A3F]'} ${className}`}>
      {children}
    </p>
  )
}
