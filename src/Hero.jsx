import { BackgroundRippleEffect } from '@/components/ui/background-ripple-effect';

export default function Hero() {
  return (
    <section className="page-gutters relative isolate flex min-h-svh items-center overflow-hidden pb-12 pt-[calc(6.5rem+env(safe-area-inset-top,0px))] sm:pb-20 sm:pt-[calc(8rem+env(safe-area-inset-top,0px))]" aria-labelledby="hero-title">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <BackgroundRippleEffect />
      </div>
      <div className="pointer-events-none mx-auto w-full max-w-7xl">
        <p className="mb-6 font-mono text-xs uppercase tracking-[0.24em] text-emerald-300 sm:text-sm">
          Frontend Developer · B.Tech CSIT Student
        </p>
        <h1 id="hero-title" className="text-[clamp(2.75rem,11vw,10rem)] font-semibold leading-[0.9] tracking-[-0.075em]">
          Akash Kumar<span className="text-emerald-300">.</span>
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-300 sm:text-xl">
          I build web apps with React and turn everyday problems into projects, from finding college exam papers to organizing tasks and exploring hotels.
        </p>
        <div className="mt-7 flex flex-wrap gap-2 sm:mt-10 sm:gap-3">
          <a href="#work" className="pointer-events-auto inline-flex min-h-11 touch-manipulation items-center gap-2 rounded-full bg-emerald-200 px-4 py-2.5 text-sm sm:px-6 font-semibold text-neutral-950 transition-colors hover:bg-emerald-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-300">
            View Projects <span aria-hidden="true">↘</span>
          </a>
          <a href="https://github.com/AlgoAkash" className="pointer-events-auto inline-flex min-h-11 touch-manipulation items-center rounded-full border border-white/25 bg-black/60 px-4 py-2.5 text-sm sm:px-5 font-semibold hover:border-emerald-300">GitHub</a>
          <a href="#contact" className="pointer-events-auto inline-flex min-h-11 touch-manipulation items-center rounded-full border border-white/25 bg-black/60 px-4 py-2.5 text-sm sm:px-5 font-semibold hover:border-emerald-300">Contact</a>
        </div>
      </div>
    </section>
  );
}
