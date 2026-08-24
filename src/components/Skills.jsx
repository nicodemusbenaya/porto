import Reveal from './Reveal.jsx'

const groups = [
  { label: 'Languages', items: ['Python', 'SQL'] },
  { label: 'Data & ML', items: ['MySQL', 'Scikit-learn', 'Pandas', 'XGBoost', 'Pentaho (ETL)'] },
  { label: 'BI & Visualization', items: ['Looker Studio', 'Tableau', 'Power BI'] },
  { label: 'Cloud & Backend', items: ['Google Cloud Platform', 'Supabase', 'FastAPI'] },
  { label: 'Frontend & Tools', items: ['React', 'Vite', 'Git & GitHub', 'Jupyter Notebook', 'Selenium', 'Google Apps Script'] },
  { label: 'Concepts', items: ['Data Warehousing', 'Star Schema Design', 'ETL Pipelines', 'Machine Learning', 'Business Intelligence', 'Data Visualization'] },
]

export default function Skills() {
  return (
    <section id="skills" className="mx-auto w-full max-w-[1200px] scroll-mt-20 px-5 py-20 md:px-8 md:py-28">
      <Reveal className="mb-12">
        <h2 className="font-display text-3xl tracking-tight md:text-5xl">Toolkit</h2>
      </Reveal>

      <div className="grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
        {groups.map((group, i) => (
          <Reveal key={group.label} delay={i * 0.05}>
            <h3 className="text-sm font-semibold text-ink">{group.label}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-line bg-surface px-4 py-1.5 text-sm text-ink-soft transition-colors hover:border-accent-deep/50 hover:text-accent-deep"
                >
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
