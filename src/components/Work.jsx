import { ArrowUpRight, GithubLogo } from '@phosphor-icons/react'
import Reveal from './Reveal.jsx'
import MiniMap from './MiniMap.jsx'
import ForecastChart from './ForecastChart.jsx'
import RocChart from './RocChart.jsx'

const cardBase =
  'overflow-hidden rounded-[20px] border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-lift active:scale-[0.99]'

function Chips({ items }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span key={item} className="rounded-full border border-line bg-paper px-3 py-1 text-xs font-medium text-ink-soft">
          {item}
        </span>
      ))}
    </div>
  )
}

function Metrics({ items }) {
  return (
    <dl className="grid grid-cols-3 gap-4">
      {items.map((m) => (
        <div key={m.label}>
          <dd className="font-display text-xl tracking-tight text-ink md:text-2xl">{m.value}</dd>
          <dt className="mt-1 text-[11px] leading-snug text-ink-soft">{m.label}</dt>
        </div>
      ))}
    </dl>
  )
}

function SourceLink({ href, label = 'Source' }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-line underline-offset-4 transition-colors hover:text-accent-deep hover:decoration-accent-deep"
    >
      <GithubLogo size={16} weight="fill" />
      {label}
    </a>
  )
}

export default function Work() {
  return (
    <section id="work" className="mx-auto w-full max-w-[1200px] scroll-mt-20 px-5 py-20 md:px-8 md:py-28">
      <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <h2 className="font-display text-3xl tracking-tight md:text-5xl">Selected work</h2>
        <p className="text-sm text-ink-soft">Three projects, end to end.</p>
      </Reveal>

      {/* Featured: InfraTrack */}
      <Reveal delay={0.05}>
        <article className={`${cardBase} grid lg:grid-cols-2`}>
          <div className="relative min-h-[280px]">
            <MiniMap />
          </div>
          <div className="p-7 md:p-10">
            <h3 className="font-display text-2xl tracking-tight md:text-3xl">InfraTrack</h3>
            <p className="mt-1.5 text-sm font-medium text-accent-deep">Road damage reporting platform</p>
            <p className="mt-4 leading-relaxed text-ink-soft">
              Community platform for reporting damaged roads. A pretrained computer vision model
              classifies damage severity from photos the moment a report is submitted.
            </p>
            <div className="mt-7 max-w-md">
              <Metrics
                items={[
                  { value: '99.1%', label: 'model mAP, Roboflow' },
                  { value: '98.1%', label: 'classification recall' },
                  { value: 'PDF · XLSX', label: 'one-click exports' },
                ]}
              />
            </div>
            <div className="mt-7">
              <Chips items={['React', 'Vite', 'Supabase', 'Roboflow CV', 'JavaScript']} />
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
              <SourceLink href="https://github.com/PPL-KelompokB-TUJ/InfraTrack" />
              <a
                href="https://infra-track-iota.vercel.app"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-line underline-offset-4 transition-colors hover:text-accent-deep hover:decoration-accent-deep"
              >
                Live demo
                <ArrowUpRight size={16} weight="bold" />
              </a>
            </div>
          </div>
        </article>
      </Reveal>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Electricity forecast */}
        <Reveal delay={0.1} className="lg:col-span-7">
          <article className={`${cardBase} flex h-full flex-col`}>
            <div className="border-b border-white/10 bg-ink p-6 md:p-8">
              <ForecastChart dark chrome={false} />
            </div>
            <div className="flex flex-1 flex-col p-7 md:p-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">COMPFEST Academy</p>
              <h3 className="mt-2 font-display text-2xl tracking-tight">Electricity consumption forecast</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">
                Dashboard that benchmarks six regression models against weather data, then serves
                fifteen-day consumption predictions for DKI Jakarta.
              </p>
              <div className="mt-6">
                <Metrics
                  items={[
                    { value: '6', label: 'models benchmarked' },
                    { value: '20+', label: 'engineered features' },
                    { value: '15-day', label: 'live forecast horizon' },
                  ]}
                />
              </div>
              <div className="mt-6">
                <Chips items={['Python', 'XGBoost', 'Scikit-learn', 'FastAPI', 'React', 'Open-Meteo API']} />
              </div>
              <div className="mt-auto pt-7">
                <SourceLink href="https://github.com/nicodemusbenaya/Electricity-Consumption-Prediction-Dashboard-COMPFEST-17" />
              </div>
            </div>
          </article>
        </Reveal>

        {/* Spotify */}
        <Reveal delay={0.15} className="lg:col-span-5">
          <article className={`${cardBase} flex h-full flex-col`}>
            <div className="border-b border-line bg-paper px-6 pb-2 pt-6 md:px-8">
              <RocChart />
            </div>
            <div className="flex flex-1 flex-col p-7 md:p-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-soft">Data mining capstone</p>
              <h3 className="mt-2 font-display text-2xl tracking-tight">Spotify song popularity prediction</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">
                Popularity and stream prediction on 1,556 top tracks, after hunting down
                data-leakage bugs in encoding and scaling.
              </p>
              <div className="mt-6">
                <Metrics
                  items={[
                    { value: '71%', label: 'classification accuracy' },
                    { value: '0.91', label: 'R² stream regression' },
                    { value: '2', label: 'leakage bugs fixed' },
                  ]}
                />
              </div>
              <div className="mt-6">
                <Chips items={['Python', 'Scikit-learn', 'LightGBM', 'Pandas', 'Chart.js']} />
              </div>
              <div className="mt-auto pt-7">
                <SourceLink href="https://github.com/nicodemusbenaya/Tubes-Datmin" />
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
