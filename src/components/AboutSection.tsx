export default function AboutSection() {
  return (
    <section id="about" className="relative bg-surface border-t-2 border-b-4 border-edge">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 pt-16 sm:pt-20 pb-20 sm:pb-24">
        <p className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-ink-muted">
          About
          <span className="h-0.5 flex-1 max-w-[420px] bg-border-theme" aria-hidden="true" />
        </p>
        <h2 className="mt-3.5 font-heading font-bold text-3xl sm:text-4xl tracking-tight text-ink">
          Nice to meet you.
        </h2>

        <div className="mt-10 sm:mt-11 grid grid-cols-1 lg:grid-cols-[386px_minmax(0,1fr)] gap-12 lg:gap-[72px] items-start">
          <img
            src="/port-1.jpg"
            alt="Archit Jagadeb smiling in front of the lit-up Qutub Minar at dusk"
            width={640}
            height={798}
            className="hard-edge [--lift:6px] block w-full max-w-[386px] h-auto rounded-[14px]"
          />

          <div className="max-w-[600px]">
            <p className="text-[1.35rem] sm:text-[1.8rem] leading-[1.4] font-medium tracking-[-0.01em] text-ink">
              I like building things that respond to people, like a bot that emails me my day and an
              AI rap battle app.
            </p>
            <div className="mt-7 space-y-[18px] text-base sm:text-[17px] leading-[1.68] text-ink-muted">
              <p>
                I spent the second half of 2026 as a research intern at IIT Ropar, reviewing the
                research on ADHD treatment and neurofeedback. I wrote a review paper on the gaps I
                found, which is currently under review.
              </p>
              <p>
                Otherwise I&apos;m studying computer science at The NorthCap University, or turning
                football stats into dashboards.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
