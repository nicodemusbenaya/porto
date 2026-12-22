import { useEffect, useState } from 'react'
import Mascot from './Mascot.jsx'
import { certs, plnLinks, profile, projects, roles, smallProjects, t as copy, tools } from './content.js'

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
        <a href="#top" className="flex min-h-11 items-center whitespace-nowrap text-[17px] font-medium tracking-tight sm:text-[20px]">
          <span>{profile.short}</span>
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

/* The competency matching app as live HTML, with sample rows. */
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
                  <span className={`inline-block whitespace-nowrap rounded-md px-2 py-0.5 text-[13px] font-medium ${tone[r.kind]}`}>{label[r.kind]}</span>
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

function Hero({ c }) {
  return (
    <section id="top" className="on-color relative flex flex-col overflow-hidden bg-action pt-[var(--nav)] text-white lg:min-h-[100svh]">
      <div className="wrap grid flex-1 items-center gap-6 pb-10 pt-12 lg:grid-cols-12 lg:py-10">
        <div data-enter className="lg:col-span-6">
          <p className="font-medium text-[#dbe5ff]">{c.hero.notice}</p>
          <h1 className="h1 mt-4">
            <span className="block text-sun">{c.hero.hi}</span> {c.hero.h1}
          </h1>
          <p className="lead mt-6">{c.hero.lead}</p>
          <div className="btn-row mt-9 flex flex-wrap gap-3">
            <a href={profile.cv} download className="btn btn--primary">{c.cv}</a>
            <a href="#projects" className="btn btn--secondary">{c.hero.secondary}</a>
          </div>
        </div>
        <div className="lg:col-span-6">
          <Mascot alt={c.hero.mascot} />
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

/* A rendered 3D scene. Sources live in tools/3d. */
function Scene({ name, className = '', alt = '' }) {
  return <img src={`/3d/${name}.webp`} alt={alt} width="1000" height="1000" loading="lazy" decoding="async" className={`scene ${className}`} />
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
    <div id="pln">
      <section className="section section--screen bg-mint">
        <div className="wrap grid items-center gap-10 xl:grid-cols-12">
          <div className="xl:col-span-5">
            <h2 className="h2">{p.h2} {p.muted}</h2>
            <h3 className="h3 mt-10">{p.hygiene.h3}</h3>
            <p className="measure mt-3">{p.hygiene.body}</p>
            <Facts items={p.hygiene.facts} />
            <div className="mt-5 flex flex-wrap gap-x-6">
              <a className="link gap-1.5" href={plnLinks.hygieneLive} target="_blank" rel="noreferrer">{p.hygiene.live} <Arrow /></a>
              <a className="link gap-1.5" href={plnLinks.hygieneRepo} target="_blank" rel="noreferrer">{p.code} <Arrow /></a>
            </div>
          </div>
          <div className="grid items-center sm:grid-cols-[1fr_300px] xl:col-span-7">
            <Scene name="hygiene" className="sm:w-[116%] sm:max-w-none" />
            <PhoneChecklist lang={lang} />
          </div>
        </div>
      </section>
      <section className="section section--screen bg-lilac">
        <div className="wrap grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:order-2 lg:col-span-5 lg:pl-6">
            <Scene name="matching" className="mx-auto max-w-[360px]" />
            <h3 className="h2">{p.matching.h3}</h3>
            <p className="measure mt-4">{p.matching.body}</p>
            <Facts items={p.matching.facts} />
            <p className="mt-5">{p.matching.note}</p>
            <a className="link mt-2 gap-1.5" href={plnLinks.matchingRepo} target="_blank" rel="noreferrer">{p.code} <Arrow /></a>
          </div>
          <div className="lg:col-span-7">
            <MatchingApp a={c.app} />
            <p className="mt-3 text-[14px]">{c.app.sample}</p>
          </div>
        </div>
      </section>
    </div>
  )
}

function ProjectCard({ p, c, lang }) {
  const href = p.live || p.repo
  return (
    <article className={`world group relative flex flex-col overflow-hidden ${p.dark ? 'on-dark' : ''}`} style={{ '--world': p.color }}>
      <div className="px-6 pt-4">
        <Scene name={p.scene} className="mx-auto max-w-[440px] transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-[1.03]" />
      </div>
      <div className="flex flex-1 flex-col p-6 pt-2 md:p-8 md:pt-2">
        <h3 className="text-[24px] font-medium leading-tight tracking-tight">
          <a href={href} target="_blank" rel="noreferrer" className="after:absolute after:inset-0 after:content-['']">{p[lang].title}</a>
        </h3>
        <p className="measure mt-3">{p[lang].body}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-6 pt-5">
          <span className="font-mono text-[13px]">{p.stack}</span>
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
    <section id="projects" className="section">
      <div className="wrap">
        <h2 className="h2 max-w-[20em]">{c.projects.h2} <span className="text-muted">{c.projects.muted}</span></h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((p) => <ProjectCard key={p.id} p={p} c={c} lang={lang} />)}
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
    <footer className="section on-color flex flex-col overflow-hidden bg-action text-white">
      <div className="wrap flex flex-1 flex-col justify-between gap-16">
        <div className="grid items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="h1"><span className="block text-sun">{c.close.thanks}</span> {c.close.line}</h2>
            <div className="btn-row mt-9 flex flex-wrap gap-3">
              <a href={profile.email} className="btn btn--primary">{c.close.email}</a>
              <a href={profile.cv} download className="btn btn--secondary">{c.cv}</a>
            </div>
          </div>
          <Scene name="cheer" className="mx-auto max-w-[480px] lg:col-span-5" />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/25 pt-6 text-[14px] text-[#dbe5ff]">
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
    document.title = `${profile.name} · ${c.title}`
  }, [lang, c])

  return (
    <>
      <Nav c={c} lang={lang} setLang={setLang} />
      <main>
        <Hero c={c} />
        <Pln c={c} lang={lang} />
        <Projects c={c} lang={lang} />
        <Experience c={c} lang={lang} />
        <Tools c={c} lang={lang} />
      </main>
      <Closing c={c} />
    </>
  )
}
