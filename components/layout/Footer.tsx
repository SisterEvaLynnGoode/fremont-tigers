import { site, footer } from '@/content/copy'
import { ExternalLink } from '@/components/shared/ExternalLink'

export function Footer() {
  return (
    <footer className="bg-ink border-t border-white/10" aria-label="Site footer">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-16 pb-28 lg:pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 mb-12">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <span className="font-display text-2xl font-medium text-white tracking-tight">
                {site.wordmark}
              </span>
              <br />
              <span className="font-mono text-xs tracking-widest text-gold/70 uppercase">
                {site.lockup}
              </span>
            </div>
            <p className="font-body text-sm text-white/60 leading-relaxed mb-4">
              {footer.tagline}
            </p>
            <address className="not-italic font-mono text-xs text-white/50 leading-loose">
              {site.address}
              <br />
              <a
                href={`tel:${site.phone.replace(/\D/g, '')}`}
                className="hover:text-gold transition-colors"
              >
                {site.phone}
              </a>
            </address>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation">
            <p className="font-mono text-xs tracking-widest uppercase text-gold mb-4">
              Navigate
            </p>
            <ul className="space-y-2">
              {footer.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-body text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <ExternalLink
                  href={site.officialUrl}
                  className="font-body text-sm text-white/60 hover:text-white transition-colors"
                >
                  Official site (fremont.ousd.org)
                </ExternalLink>
              </li>
            </ul>
          </nav>

          {/* Connect */}
          <div>
            <p className="font-mono text-xs tracking-widest uppercase text-gold mb-4">
              Connect
            </p>
            <ul className="space-y-2 mb-8">
              {footer.socialLinks.map((link) => (
                <li key={link.href}>
                  <ExternalLink
                    href={link.href}
                    className="font-body text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </ExternalLink>
                </li>
              ))}
            </ul>
            <a
              href={site.enrollUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-block
                border border-gold text-gold
                font-mono text-xs tracking-widest uppercase
                px-6 py-3
                hover:bg-gold hover:text-ink transition-colors
              "
            >
              Enroll at Fremont →
            </a>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <p className="font-mono text-xs text-white/30">
            {footer.copyright}
          </p>
          <div className="flex flex-wrap gap-4">
            <ExternalLink
              href={site.nonDiscriminationUrl}
              className="font-mono text-xs text-white/30 hover:text-white/60 transition-colors"
            >
              Non-discrimination policy
            </ExternalLink>
            <ExternalLink
              href={site.accessibilityUrl}
              className="font-mono text-xs text-white/30 hover:text-white/60 transition-colors"
            >
              Accessibility
            </ExternalLink>
          </div>
        </div>
        <p className="font-mono text-[11px] text-white/25 mt-4 max-w-xl">
          {footer.disclaimer}
        </p>
      </div>
    </footer>
  )
}
