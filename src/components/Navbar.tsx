import { useEffect, useState } from 'react';
import { fullName } from '../content/identity';
import { navigateToSection } from '../lib/useLenis';

const LINKS = [
  { id: '#about', label: 'About' },
  { id: '#skills', label: 'Expertise' },
  { id: '#work', label: 'Work' },
  { id: '#blog', label: 'Blog' },
  { id: '#contact', label: 'Contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled ? 'border-b border-line bg-void/80 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-wide items-center justify-between px-5 md:px-10">
        <a
          href="#top"
          onClick={navigateToSection}
          className="group flex items-center gap-3"
          aria-label={`${fullName}, back to top`}
        >
          <span aria-hidden="true" className="hidden h-8 w-10 shrink-0 place-items-center sm:grid border border-lime/60 font-mono text-sm text-lime transition-colors group-hover:bg-lime group-hover:text-void">
            MAO
          </span>
          <span className="max-w-32 font-mono text-[11px] uppercase tracking-mono text-muted sm:max-w-none">
            {fullName}
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={l.id}
              onClick={navigateToSection}
              className="font-mono text-[12px] uppercase tracking-mono text-muted transition-colors hover:text-ink"
            >
              {l.label}
            </a>
          ))}
        </div>

        <details className="relative md:hidden">
          <summary className="cursor-pointer px-3 py-2 font-mono text-[12px] uppercase text-ink">Menu</summary>
          <div className="absolute right-0 mt-2 grid min-w-36 gap-1 border border-line bg-void p-2">
            {LINKS.map(({ id, label }) => (
              <a key={id} href={id} className="px-3 py-2 text-sm text-ink hover:text-lime" onClick={(event) => {
                navigateToSection(event);
                event.currentTarget.closest('details')?.removeAttribute('open');
              }}>{label}</a>
            ))}
          </div>
        </details>

        <a
          href="#contact"
          onClick={navigateToSection}
          className="flex items-center gap-2 border border-lime/50 px-4 py-2 font-mono text-[11px] uppercase tracking-mono text-lime transition-colors hover:bg-lime hover:text-void"
        >
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-lime animate-pulse-dot" aria-hidden />
          Contact
        </a>
      </nav>
    </header>
  );
}
