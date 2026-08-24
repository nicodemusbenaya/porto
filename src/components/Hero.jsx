import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, DownloadSimple } from '@phosphor-icons/react'
import ForecastChart from './ForecastChart.jsx'

const stats = [
  { value: '3.87', label: 'GPA · Telkom University Jakarta' },
  { value: '2', label: 'Teaching assistant roles' },
  { value: '930', label: 'TOEIC score, ETS' },
  { value: 'BNSP', label: 'Certified data analyst' },
]

export default function Hero() {
  const reduce = useReducedMotion()
  const enter = (delay) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] },
  })

  return (
    <section id="top" className="relative overflow-hidden pt-16">
      <div aria-hidden="true" className="bg-blueprint absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,black_35%,transparent_100%)]" />

      <div className="relative mx-auto grid w-full max-w-[1200px] items-center gap-14 px-5 py-16 md:px-8 md:py-20 lg:min-h-[calc(100dvh-11rem)] lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.p {...enter(0)} className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-ink-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Nicodemus Benaya Tobing · Jakarta
          </motion.p>

          <motion.h1 {...enter(0.08)} className="mt-5 pb-2 font-display text-[2.6rem] leading-[1.08] tracking-tight md:text-6xl lg:text-[4.4rem]">
            Turning raw data into <em className="italic text-accent-deep">clear</em> decisions.
          </motion.h1>

          <motion.p {...enter(0.16)} className="mt-6 max-w-[52ch] text-base leading-relaxed text-ink-soft md:text-lg">
            Information Systems student at Telkom University Jakarta building ML pipelines, data
            warehouses and dashboards that ship to production.
          </motion.p>

          <motion.div {...enter(0.24)} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-accent-deep px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-ink active:scale-[0.98]"
            >
              View selected work
              <ArrowRight size={16} weight="bold" className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="/nicodemus-benaya-tobing-cv.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent-deep/50 hover:text-accent-deep active:scale-[0.98]"
            >
              <DownloadSimple size={16} weight="bold" />
              Download CV
            </a>
          </motion.div>
        </div>

        <motion.div {...enter(0.35)} className="lg:col-span-5">
          <div className="rounded-[20px] border border-line bg-surface p-5 shadow-[0_2px_12px_rgb(12_26_31/0.05)] md:p-6">
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold">Electricity demand forecast</p>
                <p className="mt-0.5 font-mono text-[11px] text-ink-soft">15-day horizon · Open-Meteo API</p>
              </div>
            </div>
            <ForecastChart />
          </div>
        </motion.div>
      </div>

      <div className="relative border-t border-line bg-surface/70">
        <dl className="mx-auto grid w-full max-w-[1200px] grid-cols-2 gap-y-10 px-5 py-10 md:grid-cols-4 md:px-8 md:py-12">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dd className="font-display text-3xl tracking-tight md:text-4xl">{stat.value}</dd>
              <dt className="mt-1.5 max-w-[22ch] text-xs leading-snug text-ink-soft">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
