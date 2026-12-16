import { useEffect, useState } from 'react'
import { certs, plnLinks, profile, projects, roles, smallProjects, t as copy, tools } from './content.js'
import { Bars, Forecast, MapViz, Pipeline } from './visuals.jsx'

const LANGS = ['en', 'id']

function initialLang() {
  const q = new URLSearchParams(window.location.search).get('lang')
  if (LANGS.includes(q)) return q
  const saved = localStorage.getItem('lang')
  if (LANGS.includes(saved)) return saved
  return navigator.language?.toLowerCase().startsWith('id') ? 'id' : 'en'
}

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function LangSwitch({ lang, setLang, label }) {
  return (
    <div role="group" aria-label={label} className="flex rounded-lg border border-line p-0.5">
      {LANGS.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={`h-10 min-w-11 rounded-md px-2 text-[13px] font-medium transition-colors ${lang === l ? 'bg-ink text-dark-ink' : 'text-muted hover:text-ink'}`}
        >
          {l === 'en' ? 'EN' : 'ID'}
        </button>
      ))}
    </div>
  )
}

function Nav({ c, lang, setLang }) {
  const items = [
    ['#pln', c.nav.pln],
    ['#projects', c.nav.projects],
    ['#experience', c.nav.experience],
    ['#tools', c.nav.tools],
  ]
  return (
    <header className="fixed inset-x-0 top-0 z-10 h-[var(--nav)] border-b border-line bg-bg">
      <div className="wrap flex h-full items-center justify-between gap-4">
        <a className="skip-link" href="#top">{c.skip}</a>
        <a href="#top" className="flex items-center gap-2.5 text-[20px] font-medium tracking-tight">
          <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-lg bg-ink text-[15px] font-semibold text-dark-ink">N</span>
          <span className="hidden sm:inline">{profile.short}</span>
        </a>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-[15px] font-medium">
            {items.map(([href, label]) => (
              <li key={href}>
                <a href={href} className="text-muted transition-colors hover:text-ink">{label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <LangSwitch lang={lang} setLang={setLang} label={c.langLabel} />
          <a href={profile.cv} download className="btn btn--primary hidden sm:inline-flex">{c.cv}</a>
        </div>
      </div>
    </header>
  )
}

/* The hero picture: the competency matching app as live HTML. */
function MatchingApp({ a }) {
  const rows = [
    { unit: 'Pemeliharaan gardu distribusi', score: 86, kind: 'strong' },
    { unit: 'Pengoperasian panel tegangan menengah', score: 63, kind: 'partial' },
    { unit: 'Pengujian proteksi jaringan distribusi', score: 58, kind: 'partial' },
    { unit: 'Inspeksi jaringan tegangan rendah', score: 41, kind: 'none' },
    { unit: 'Pengelolaan dokumen teknik', score: 22, kind: 'none' },
  ]
  const tone = { strong: 'bg-[#dcefe2] text-[#1d5e33]', partial: 'bg-[#f6e7c8] text-[#6b4a0c]', none: 'bg-[#e6e5e1] text-[#5f5d55]' }
  const label = { strong: a.strong, partial: a.partial, none: a.none }
  return (
    <div className="app-frame w-full text-[14px] shadow-[0_30px_60px_-30px_rgb(38_37_30/0.45)]">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#d8d6d0]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#d8d6d0]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#d8d6d0]" />
        <span className="ml-3 font-medium">{a.title}</span>
        <span className="ml-auto hidden font-mono text-[13px] text-muted md:inline">{a.model}</span>
      </div>
      <div className="p-4 md:p-6">
        <p className="label">{a.search}</p>
        <div className="mt-1.5 rounded-lg border border-line bg-white px-3 py-2.5 font-medium">{a.query}</div>
        <table className="mt-4 w-full border-collapse text-left">
          <thead>
            <tr className="label">
              <th className="pb-2 font-medium">{a.cols[0]}</th>
              <th className="w-[30%] pb-2 font-medium">{a.cols[1]}</th>
              <th className="pb-2 text-right font-medium">{a.cols[2]}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.unit} className="border-t border-line">
                <td className="py-3.5 pr-3">{r.unit}</td>
                <td className="py-3 pr-3">
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#e6e5e1]">
                      <div className="bar-fill h-full rounded-full bg-action" style={{ width: `${r.score}%` }} />
                    </div>
                    <span className="w-6 text-right font-mono text-[13px]">{r.score}</span>
                  </div>
                </td>
                <td className="py-3 text-right">
                  <span className={`inline-block rounded-md px-2 py-0.5 text-[13px] font-medium ${tone[r.kind]}`}>{label[r.kind]}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-4 hidden grid-cols-3 gap-3 rounded-lg bg-[#efeeea] p-3 sm:grid">
          {a.dims.map((d, i) => (
            <div key={d}>
              <p className="label">{d}</p>
              <p className="font-mono text-[15px]">{[71, 58, 60][i]}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 hidden items-center gap-2 text-[13px] text-muted sm:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-[#c58a12]" /> {a.reviewer}
        </p>
      </div>
    </div>
  )
}

function Hero({ c, a }) {
  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col pb-16 pt-[calc(var(--nav)+48px)] lg:h-[100svh]">
      <div className="wrap grid flex-1 content-start items-start gap-12 lg:grid-cols-12">
        <div data-enter className="lg:col-span-6">
          <p className="text-[14px] text-muted">{c.hero.notice}</p>
          <h1 className="h1 mt-4">{c.hero.h1}</h1>
          <p className="lead mt-6 text-ink">{c.hero.lead}</p>
          <div className="btn-row mt-9 flex flex-wrap gap-3">
            <a href={profile.cv} download className="btn btn--primary">{c.cv}</a>
            <a href="#projects" className="btn btn--secondary">{c.hero.secondary}</a>
          </div>
        </div>
        <div data-enter className="lg:col-span-6">
          <MatchingApp a={a} />
        </div>
      </div>
    </section>
  )
}

/* A phone with the inspection checklist as live HTML. */
function PhoneChecklist({ lang }) {
  const items =
    lang === 'id'
      ? ['Lantai bersih dan kering', 'Wastafel tidak tersumbat', 'Tempat sampah dikosongkan', 'Cermin bebas noda', 'Persediaan tisu terisi']
      : ['Floor clean and dry', 'Sink drains freely', 'Bins emptied', 'Mirror free of marks', 'Tissue restocked']
  const done = [true, true, true, false, false]
  return (
    <div className="mx-auto w-[300px] rounded-[40px] border-[6px] border-ink bg-[#f7f7f5] p-4 shadow-[0_30px_60px_-30px_rgb(38_37_30/0.5)]">
      <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-[#d8d6d0]" />
      <p className="label">{lang === 'id' ? 'Toilet lantai 2 · Inspeksi 1' : 'Restroom floor 2 · Inspection 1'}</p>
      <p className="mt-1 text-[15px] font-medium">{lang === 'id' ? 'Checklist kualitas' : 'Quality checklist'}</p>
      <ul className="mt-3 space-y-2">
        {items.map((it, i) => (
          <li key={it} className="flex items-center gap-2.5 rounded-lg bg-white px-2.5 py-2 text-[13px]">
            <span className={`grid h-4 w-4 shrink-0 place-items-center rounded ${done[i] ? 'bg-action' : 'border border-[#b9b7b0]'}`}>
              {done[i] && (
                <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true">
                  <path d="M2.5 6.5l2.2 2.2 4.8-5" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              )}
            </span>
            {it}
          </li>
        ))}
      </ul>
      <div className="mt-3 grid grid-cols-3 gap-1.5">
        {[0, 1, 2].map((i) => (
          <div key={i} className={`aspect-square rounded-md ${i < 2 ? 'bg-[#cfd9cf]' : 'border border-dashed border-[#b9b7b0]'}`} />
        ))}
      </div>
      <div className="mt-3 rounded-lg bg-action py-2 text-center text-[13px] font-medium text-white">{lang === 'id' ? 'Kirim inspeksi' : 'Submit inspection'}</div>
    </div>
  )
}

/* Diagram card: one input, one processor, three lanes, with pulses. */
function MatchDiagram({ d }) {
  const ys = [50, 150, 250]
  return (
    <div className="loop-host card p-6 md:p-10">
      <svg viewBox="0 0 520 300" className="h-auto w-full" role="img" aria-label={`${d.input} → ${d.engine}`}>
        <rect x="4" y="128" width="130" height="44" rx="10" fill="#f7f7f5" stroke="rgb(38 37 30 / .25)" />
        <text x="69" y="155" textAnchor="middle" fontSize="14" fill="#26251e" fontFamily="Manrope Variable">{d.input}</text>
        <path d="M134 150 H176" stroke="rgb(38 37 30 / .3)" />
        <path className="pulse" d="M134 150 H176" stroke="#2456d6" strokeWidth="2.5" />
        <rect x="176" y="118" width="150" height="64" rx="12" fill="#26251e" />
        <foreignObject x="182" y="122" width="138" height="56">
          <div style={{ color: '#efeee9', font: '500 13px/1.3 "Manrope Variable"', height: '100%', display: 'grid', placeItems: 'center', textAlign: 'center' }}>{d.engine}</div>
        </foreignObject>
        {ys.map((y, i) => (
          <g key={y}>
            <path d={`M326 150 C360 150, 360 ${y}, 392 ${y}`} fill="none" stroke="rgb(38 37 30 / .3)" />
            <path className="pulse" style={{ animationDelay: `${i * 0.4}s` }} d={`M326 150 C360 150, 360 ${y}, 392 ${y}`} fill="none" stroke={['#2a8a4b', '#c58a12', '#8a877d'][i]} strokeWidth="2.5" />
            <rect x="392" y={y - 18} width="124" height="36" rx="8" fill="#f7f7f5" stroke="rgb(38 37 30 / .2)" />
            <circle cx="406" cy={y} r="4" fill={['#2a8a4b', '#c58a12', '#8a877d'][i]} />
            <foreignObject x="414" y={y - 16} width="100" height="32">
              <div style={{ color: '#26251e', font: '500 11.5px/1.2 "Manrope Variable"', height: '100%', display: 'flex', alignItems: 'center' }}>{d.lanes[i]}</div>
            </foreignObject>
          </g>
        ))}
      </svg>
    </div>
  )
}

function Facts({ items }) {
  return (
    <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
      {items.map((f) => (
        <li key={f} className="font-mono text-[14px]">{f}</li>
      ))}
    </ul>
  )
}

function Pln({ c, lang }) {
  const p = c.pln
  return (
    <section id="pln" className="section bg-surface" style={{ '--h': 2 }}>
      <div className="wrap g2">
        <div className="grid content-start gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <h2 className="h2">{p.h2} <span className="text-muted">{p.muted}</span></h2>
            <h3 className="h3 mt-12">{p.hygiene.h3}</h3>
            <p className="measure mt-3">{p.hygiene.body}</p>
            <Facts items={p.hygiene.facts} />
            <div className="mt-5 flex flex-wrap gap-x-6">
              <a className="link gap-1.5" href={plnLinks.hygieneLive} target="_blank" rel="noreferrer">{p.hygiene.live} <Arrow /></a>
              <a className="link gap-1.5" href={plnLinks.hygieneRepo} target="_blank" rel="noreferrer">{p.code} <Arrow /></a>
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <PhoneChecklist lang={lang} />
          </div>
        </div>
        <div className="grid content-start gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <MatchDiagram d={p.diagram} />
          </div>
          <div className="lg:col-span-5">
            <h3 className="h3">{p.matching.h3}</h3>
            <p className="measure mt-3">{p.matching.body}</p>
            <Facts items={p.matching.facts} />
            <p className="mt-5 text-muted">{p.matching.note}</p>
            <a className="link mt-2 gap-1.5" href={plnLinks.matchingRepo} target="_blank" rel="noreferrer">{p.code} <Arrow /></a>
          </div>
        </div>
      </div>
    </section>
  )
}

const visuals = { map: MapViz, bars: Bars, pipeline: Pipeline, forecast: Forecast }

function ProjectCard({ p, c, lang }) {
  const V = visuals[p.visual]
  const href = p.live || p.repo
  return (
    <article className="card card--lift group relative flex flex-col overflow-hidden">
      <div className="h-[200px] overflow-hidden border-b border-line bg-[#f2f1ed] px-2 py-3 md:h-[290px]">
        <div className="h-full transition-transform duration-300 group-hover:scale-[1.02]">
          <V />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-[20px] font-medium leading-snug tracking-tight">
          <a href={href} target="_blank" rel="noreferrer" className="after:absolute after:inset-0 after:content-['']">{p[lang].title}</a>
        </h3>
        <p className="mt-2">{p[lang].body}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-6 pt-4">
          <span className="font-mono text-[13px] text-muted">{p.stack}</span>
          <span className="relative z-[1] flex gap-x-5">
            {p.live && <a className="link gap-1.5" href={p.live} target="_blank" rel="noreferrer">{c.projects.live} <Arrow /></a>}
            <a className="link gap-1.5" href={p.repo} target="_blank" rel="noreferrer">{c.projects.code} <Arrow /></a>
          </span>
        </div>
      </div>
    </article>
  )
}

function Projects({ c, lang }) {
  return (
    <section id="projects" className="section" style={{ '--h': 2 }}>
      <div className="wrap g2">
        <div className="grid content-start">
          <h2 className="h2 max-w-[20em]">{c.projects.h2} <span className="text-muted">{c.projects.muted}</span></h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {projects.slice(0, 2).map((p) => <ProjectCard key={p.id} p={p} c={c} lang={lang} />)}
          </div>
        </div>
        <div className="grid content-start gap-6 md:grid-cols-2">
          {projects.slice(2).map((p) => <ProjectCard key={p.id} p={p} c={c} lang={lang} />)}
        </div>
      </div>
    </section>
  )
}

function Experience({ c, lang }) {
  return (
    <section id="experience" className="section on-dark bg-dark text-dark-ink">
      <div className="wrap">
        <h2 className="h2">{c.experience.h2}</h2>
        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <ul className="lg:col-span-8">
            {roles[lang].map((r) => (
              <li key={r.title} className="grid gap-1 border-t border-white/15 py-5 md:grid-cols-[1fr_auto] md:gap-8">
                <div>
                  <h3 className="text-[18px] font-medium tracking-tight">{r.title}</h3>
                  <p className="text-[14px] text-[#b5b3aa]">{r.org}</p>
                  {r.text && <p className="measure mt-2">{r.text}</p>}
                </div>
                <p className="text-[14px] text-[#b5b3aa] md:text-right">{r.period}</p>
              </li>
            ))}
          </ul>
          <ul className="lg:col-span-4">
            {certs.map(([name, detail]) => (
              <li key={name} className="flex items-baseline justify-between gap-4 border-t border-white/15 py-5">
                <span className="font-medium">{name}</span>
                <span className="font-mono text-[14px] text-[#b5b3aa]">{detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Tools({ c, lang }) {
  return (
    <section id="tools" className="section">
      <div className="wrap">
        <h2 className="h2">{c.tools.h2}</h2>
        <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {tools.map(([name, slug, color]) => (
            <li key={slug} className="card flex items-center gap-3 px-4 py-3.5">
              <span className="icon" style={{ '--src': `url(/icons/${slug}.svg)`, '--c': color }} aria-hidden="true" />
              <span className="text-[15px] font-medium">{name}</span>
            </li>
          ))}
        </ul>
        <h3 className="h3 mt-16">{c.tools.more}</h3>
        <ul className="mt-4 grid gap-x-6 md:grid-cols-3">
          {smallProjects.map((p) => (
            <li key={p.repo} className="border-t border-line">
              <a href={p.repo} target="_blank" rel="noreferrer" className="group flex min-h-[64px] items-center justify-between gap-4 py-3">
                <span>{p[lang]}</span>
                <span className="text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-ink"><Arrow /></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Closing({ c }) {
  const links = [
    ['GitHub', profile.github],
    ['LinkedIn', profile.linkedin],
  ]
  return (
    <footer className="section on-dark flex flex-col bg-dark text-dark-ink">
      <div className="wrap flex flex-1 flex-col justify-between gap-16">
        <div>
          <p className="text-[clamp(44px,6vw+16px,112px)] font-medium leading-[0.95] tracking-[-0.05em]">{profile.name}</p>
          <p className="lead mt-8 text-[#d6d4cc]">{c.close.line}</p>
          <div className="btn-row mt-8 flex flex-wrap gap-3">
            <a href={profile.cv} download className="btn btn--primary">{c.cv}</a>
            <a href={profile.email} className="btn btn--secondary">{c.close.email}</a>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-[14px] text-[#b5b3aa]">
          <span>© {new Date().getFullYear()} {profile.name} · {c.close.legal}</span>
          <span className="flex gap-6">
            {links.map(([label, href]) => (
              <a key={label} className="link" href={href} target="_blank" rel="noreferrer">{label}</a>
            ))}
          </span>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const [lang, setLangState] = useState(initialLang)
  const c = copy[lang]

  const setLang = (l) => {
    setLangState(l)
    localStorage.setItem('lang', l)
    const url = new URL(window.location.href)
    url.searchParams.set('lang', l)
    window.history.replaceState(null, '', url)
  }

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = `${profile.name} · ${c.hero.h1}`
  }, [lang, c])

  return (
    <>
      <Nav c={c} lang={lang} setLang={setLang} />
      <main>
        <Hero c={c} a={c.app} />
        <Pln c={c} lang={lang} />
        <Projects c={c} lang={lang} />
        <Experience c={c} lang={lang} />
        <Tools c={c} lang={lang} />
      </main>
      <Closing c={c} />
    </>
  )
}
