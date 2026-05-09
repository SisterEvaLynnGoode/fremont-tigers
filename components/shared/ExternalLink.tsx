import type { AnchorHTMLAttributes, ReactNode } from 'react'

interface ExternalLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string
  children: ReactNode
  className?: string
}

export function ExternalLink({ href, children, className = '', ...rest }: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      {...rest}
    >
      {children}
      <svg
        aria-hidden="true"
        focusable="false"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 12 12"
        className="inline-block ml-1 w-3 h-3 translate-y-[-1px] opacity-60"
      >
        <path
          d="M10 1H7V2.5H9.5V9.5H2.5V7H1V11H11V1H10Z"
          fill="currentColor"
        />
        <path
          d="M5.5 1H1V5.5H2.5V3.56L7.47 8.53L8.53 7.47L3.56 2.5H5.5V1Z"
          fill="currentColor"
        />
      </svg>
    </a>
  )
}
