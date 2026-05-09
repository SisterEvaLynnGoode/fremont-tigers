import { trajectory } from '@/content/copy'
import { winningStats } from '@/content/stats'

export function Trajectory() {
  return (
    <section
      id="trajectory"
      className="bg-cream text-ink py-24 md:py-36 lg:py-44"
      aria-label="School performance data and trajectory"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16 md:mb-20">
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-forest/50 mb-4">
            {trajectory.eyebrow}
          </p>
          <h2 className="font-display font-medium text-[2.5rem] md:text-[4rem] leading-tight text-ink mb-4 max-w-3xl">
            {trajectory.headline}
          </h2>
          <p className="font-body text-base md:text-lg text-ink/60 max-w-2xl">
            {trajectory.subhead}
          </p>
        </div>

        {/* "What's working" stat cards */}
        <div className="mb-20 md:mb-24">
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-forest mb-8">
            What&rsquo;s working
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-ink/10">
            {winningStats.map((stat) => (
              <div key={stat.label} className="bg-cream p-8 md:p-10 flex flex-col gap-3">
                <div className="font-display font-medium text-[3.5rem] md:text-[4.5rem] leading-none text-forest">
                  {stat.value}
                </div>
                <div className="font-body text-sm md:text-base font-medium text-ink">
                  {stat.label}
                </div>
                {stat.context && (
                  <p className="font-body text-sm text-ink/60 leading-relaxed">
                    {stat.context}
                  </p>
                )}
                <p className="font-mono text-[10px] tracking-widest uppercase text-ink/30 mt-auto pt-2 border-t border-ink/10">
                  {stat.source}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* "What we're working on" */}
        <div className="max-w-3xl">
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-ink/50 mb-6">
            {trajectory.workingOnHeadline}
          </p>
          <p className="font-body text-base md:text-lg text-ink/70 leading-relaxed mb-8">
            {trajectory.workingOnBody}
          </p>
          <p className="font-mono text-xs text-ink/40">
            {trajectory.sourceNote}
          </p>
        </div>
      </div>
    </section>
  )
}
