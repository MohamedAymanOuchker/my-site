import { renderToString, renderToStaticMarkup } from 'react-dom/server';
import App from './App';
import {
  educationalRobotPath, educationalRobotRepo, fullName,
  githubUrl, linkedInUrl, portfolioUrl,
} from './content/identity';

const base = import.meta.env.BASE_URL;

// This entry is loaded only during prerendering.
// eslint-disable-next-line react-refresh/only-export-components
function StaticPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="grain min-h-screen bg-void text-ink">
      <header className="border-b border-line">
        <nav aria-label="Portfolio" className="mx-auto flex max-w-3xl flex-wrap items-center gap-x-6 gap-y-2 px-5 py-5">
          <a className="font-display font-semibold text-lime" href={base}>{fullName}</a>
          <a className="text-muted hover:text-ink" href={`${base}#work`}>Projects</a>
          <a className="text-muted hover:text-ink" href={`${base}#contact`}>Contact</a>
        </nav>
      </header>
      <main className="relative mx-auto max-w-3xl px-5 py-16 md:py-24">
        <h1 className="font-display text-4xl font-bold leading-tight md:text-6xl">{title}</h1>
        <div className="mt-8 space-y-6 text-lg leading-relaxed text-muted">{children}</div>
      </main>
    </div>
  );
}

const profileSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: portfolioUrl,
  mainEntity: {
    '@type': 'Person',
    '@id': `${portfolioUrl}#person`,
    name: fullName,
    jobTitle: 'Robotics & AI Engineer',
    url: portfolioUrl,
    sameAs: [githubUrl, linkedInUrl],
  },
};

export function renderPages() {
  return [
    {
      path: '',
      title: `${fullName} | Robotics & AI Engineer`,
      description: `Official portfolio of ${fullName}, State Engineer in Robotics and AI. Explore selected engineering projects and find his official profiles.`,
      canonical: portfolioUrl,
      schema: profileSchema,
      interactive: true,
      body: renderToString(<App />),
    },
    {
      path: educationalRobotPath,
      title: `Educational Robot | ${fullName}`,
      description: `An ESP32 and Flutter educational robotics prototype documented by ${fullName}, with block programming and Bluetooth control.`,
      canonical: new URL(educationalRobotPath, portfolioUrl).href,
      body: renderToStaticMarkup(
        <StaticPage title="Educational Robot">
          <p>Educational Robot is an engineering final-year project documented by {fullName}. The prototype lets children practice programming by controlling a physical robot from a mobile app.</p>
          <section aria-labelledby="architecture">
            <h2 id="architecture" className="mb-2 font-display text-2xl font-semibold text-ink">Hardware and software</h2>
            <p>The public repository documents ESP32 firmware, a Flutter Android app with visual block programming, and Bluetooth Low Energy control. It includes assembly documentation and a progressive set of programming activities.</p>
          </section>
          <section aria-labelledby="status">
            <h2 id="status" className="mb-2 font-display text-2xl font-semibold text-ink">Prototype status</h2>
            <p>The repository records physical validation and printable CAD exports as pending. Final delivered build cost and comparative learning outcomes have yet to be established.</p>
          </section>
          <p><a className="text-lime underline underline-offset-4" href={educationalRobotRepo}>Read the Educational Robot source and build documentation on GitHub</a></p>
        </StaticPage>,
      ),
    },
    {
      path: '404.html',
      title: `Page not found | ${fullName}`,
      description: 'This portfolio page could not be found.',
      body: renderToStaticMarkup(
        <StaticPage title="Page not found">
          <p>The requested address does not match a portfolio page.</p>
          <p><a className="text-lime underline underline-offset-4" href={base}>Return to the portfolio</a></p>
        </StaticPage>,
      ),
    },
  ];
}
