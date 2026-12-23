type BrandProps = {
  compact?: boolean
  className?: string
}

export function Brand({ compact = false, className = '' }: BrandProps) {
  return (
    <a href="#top" className={`inline-flex items-center gap-3 ${className}`} aria-label="Glimware home">
      <img
        src="/media/emblem.png"
        alt=""
        width={compact ? 36 : 44}
        height={compact ? 39 : 48}
        className="logo-glow h-9 w-auto md:h-10"
      />
      <img
        src="/media/wordmark.png"
        alt="Glimware"
        width={148}
        height={18}
        className="h-[0.85rem] w-auto md:h-[0.95rem]"
      />
    </a>
  )
}
