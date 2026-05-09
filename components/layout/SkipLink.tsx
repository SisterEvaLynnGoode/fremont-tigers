export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="
        sr-only focus:not-sr-only
        fixed top-2 left-2 z-[9999]
        bg-gold text-ink
        font-mono text-xs tracking-wider uppercase
        px-4 py-2 rounded
        focus:outline-none
      "
    >
      Skip to main content
    </a>
  )
}
