import { fullName } from '../content/identity';
import { navigateToSection } from '../lib/useLenis';

export function Footer() {
  return (
    <footer className="border-t border-line bg-void">
      <div className="mx-auto flex max-w-wide flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-10">
        <a
          href="#top"
          onClick={navigateToSection}
          className="text-left font-display text-xl font-semibold text-ink transition-colors hover:text-lime"
        >
          {fullName}
        </a>
        <p className="font-mono text-[11px] uppercase tracking-mono text-faint">
          Robotics &amp; AI Engineer · Built with React
        </p>
      </div>
    </footer>
  );
}
