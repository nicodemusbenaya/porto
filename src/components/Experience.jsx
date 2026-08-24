import Reveal from './Reveal.jsx'

const roles = [
  {
    title: 'Quality, Performance & Finance Intern',
    org: 'PT PLN (Persero), UPS · South Jakarta',
    period: 'Jul 2026 – Present',
    points: [
      'Validates certificate records across HXMS and CERMAT databases through cleansing, date normalization and anomaly detection.',
      'Built a dynamic Google Apps Script dashboard to monitor administrative performance metrics.',
      'Engineered an AI wrapper application that automates sentiment analysis.',
    ],
  },
  {
    title: 'Database & Data Warehouse Teaching Assistant',
    org: 'Telkom University Jakarta',
    period: 'Feb 2025 – Nov 2025',
    points: [
      'Taught SQL fundamentals and data warehouse concepts (Pentaho ETL, star schema, dashboards) to classes of 35–40 students across two semesters.',
      'Assessed mid-term and final project results for both courses.',
    ],
  },
  {
    title: 'BSc Information Systems, GPA 3.87 / 4.00',
    org: 'Telkom University Jakarta',
    period: 'Expected 2027',
    points: [
      'Coursework: Database, Data Warehouse, Data Mining, Discrete Mathematics, Statistics, Information Systems Analysis & Design.',
      'Served as teaching assistant for both the Database and Data Warehouse courses.',
    ],
  },
]

const certifications = [
  { name: 'BNSP Data Analyst', detail: 'Badan Nasional Sertifikasi Profesi' },
  { name: 'TOEIC Listening & Reading', detail: '930 / 990 · ETS' },
  { name: 'SAP01', detail: 'Score 85.71%' },
  { name: 'SAP SCM500', detail: 'Score 90%' },
]

export default function Experience() {
  return (
    <section id="experience" className="border-t border-line bg-surface">
      <div className="mx-auto grid w-full max-w-[1200px] scroll-mt-20 gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <Reveal>
              <h2 className="font-display text-3xl tracking-tight md:text-5xl">Experience</h2>
              <p className="mt-4 max-w-[38ch] leading-relaxed text-ink-soft">
                From lecture halls to Indonesia&apos;s state utility: teaching databases by day,
                validating production data by day too.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-8">
          <Reveal delay={0.05}>
            <ul className="divide-y divide-line border-y border-line">
              {roles.map((role) => (
                <li key={role.title} className="grid gap-2 py-7 md:grid-cols-[1fr_auto] md:gap-8">
                  <div className="max-w-[62ch]">
                    <h3 className="text-base font-semibold tracking-tight">{role.title}</h3>
                    <p className="mt-0.5 text-sm text-ink-soft">{role.org}</p>
                    <ul className="mt-3 space-y-1.5">
                      {role.points.map((point) => (
                        <li key={point} className="flex gap-2.5 text-sm leading-relaxed text-ink-soft">
                          <span aria-hidden="true" className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-accent" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="font-mono text-xs text-ink-soft md:whitespace-nowrap md:pt-1">{role.period}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="mt-12">
            <h3 className="text-sm font-semibold text-ink-soft">Certifications</h3>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {certifications.map((cert) => (
                <li key={cert.name} className="flex items-baseline justify-between gap-6 py-3.5">
                  <span className="text-sm font-medium">{cert.name}</span>
                  <span className="text-right font-mono text-xs text-ink-soft">{cert.detail}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
