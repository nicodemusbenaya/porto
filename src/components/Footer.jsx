import { EnvelopeSimple, GithubLogo, LinkedinLogo, MapPin, Phone } from '@phosphor-icons/react'
import Reveal from './Reveal.jsx'

const socials = [
  { icon: GithubLogo, label: 'GitHub', href: 'https://github.com/nicodemusbenaya' },
  { icon: LinkedinLogo, label: 'LinkedIn', href: 'https://linkedin.com/in/nicodemustobing' },
  { icon: Phone, label: '+62 821-7737-4483', href: 'tel:+6282177374483' },
  { icon: MapPin, label: 'Jakarta, Indonesia', href: null },
]

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-line bg-surface">
      <div className="mx-auto w-full max-w-[1200px] scroll-mt-20 px-5 py-20 md:px-8 md:py-28">
        <Reveal className="max-w-[720px]">
          <h2 className="font-display text-4xl leading-[1.1] tracking-tight md:text-6xl">
            Have data worth <em className="italic text-accent-deep">understanding</em>?
          </h2>
          <p className="mt-5 max-w-[52ch] leading-relaxed text-ink-soft">
            Open to internships and junior roles in data analysis, BI and frontend engineering.
          </p>
          <a
            href="mailto:tobingnicodemus@gmail.com"
            className="mt-9 inline-flex items-center gap-2.5 rounded-full bg-accent-deep px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-ink active:scale-[0.98]"
          >
            <EnvelopeSimple size={17} weight="bold" />
            tobingnicodemus@gmail.com
          </a>
        </Reveal>

        <div className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-line pt-8">
          {socials.map(({ icon: Icon, label, href }) =>
            href ? (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noreferrer' : undefined}
                className="inline-flex items-center gap-2 text-sm font-medium text-ink-soft transition-colors hover:text-accent-deep"
              >
                <Icon size={17} />
                {label}
              </a>
            ) : (
              <span key={label} className="inline-flex items-center gap-2 text-sm font-medium text-ink-soft">
                <Icon size={17} />
                {label}
              </span>
            ),
          )}
        </div>

        <p className="mt-8 font-mono text-xs text-ink-soft">
          © 2026 Nicodemus Benaya Tobing · Built with React, Tailwind CSS & Motion
        </p>
      </div>
    </footer>
  )
}
