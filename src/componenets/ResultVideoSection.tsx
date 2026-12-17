const ResultVideoSection = () => (
  <section id="result-preparation" className="scroll-mt-24 bg-background px-5 py-12 sm:px-8 sm:py-16">
    <div className="mx-auto grid max-w-[1140px] items-center gap-8 lg:grid-cols-[0.75fr_1.25fr]">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Vedant Mentors · ICSE</p>
        <h2 className="mt-3 font-display text-4xl leading-tight text-foreground sm:text-5xl">2025–2026<br /><span className="text-primary">Result Preparation</span></h2>
        <p className="mt-4 max-w-md text-sm leading-6 text-muted-foreground">Watch the preparation session and see how our mentors approach board-focused study.</p>
      </div>
      <div className="aspect-video overflow-hidden border border-border bg-muted">
        <iframe
          className="h-full w-full"
          src="https://www.youtube-nocookie.com/embed/sYCYlgK1fR4?controls=1&modestbranding=1&rel=0&cc_load_policy=0&playsinline=1"
          title="2025–2026 Result Preparation by Vedant Mentors"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>
    </div>
  </section>
);

export default ResultVideoSection;