import type { Metadata } from "next";
import { releases, origins } from "./content";

const monthDay = (iso: string) => iso.slice(5).replace("-", ".");
const readable = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
import { Install } from "./install";
import { Nav } from "./nav";
import { Footer } from "./footer";
import { ScrollMotion } from "./scroll-motion";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  const latest = releases[0];

  return (
    <>
      <Nav />
      <main>
        <section className="hero container" aria-labelledby="hero-title">
          <div className="hero__copy">
            <h1 id="hero-title"><span className="nowrap">Open-source</span> parts from the apps I ship.</h1>
            <p className="lead hero__lead">
              Components, agent skills and auth plugins, each one finished and free.
            </p>
            <div className="hero__actions">
              <a className="btn btn--primary" href="https://ui.dxbh.dev">
                Browse the components
              </a>
              <a className="btn btn--quiet" href="https://skills.dxbh.dev">
                Find a skill
              </a>
            </div>
          </div>

          {/* The latest release as a title card on a CRT: type on two flat cels, nothing drawn. */}
          <figure className="crt" aria-label={`Latest release: ${latest.name}, ${readable(latest.released)}`}>
            <div className="crt__screen">
              <p className="osd osd--tl" aria-hidden="true">dxbh.dev</p>
              <p className="osd osd--tr" aria-hidden="true">{latest.released}</p>
              <p className="crt__kicker" aria-hidden="true">Latest release</p>
              <p className="crt__title" aria-hidden="true">{latest.name}</p>
              <ul className="crt__facts osd-text" aria-hidden="true">
                {latest.reading.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
              <p className="sub crt__sub" aria-hidden="true">
                {latest.kind}
              </p>
            </div>
          </figure>
        </section>

        <section id="releases" className="releases container" aria-labelledby="releases-title">
          <div className="section-head">
            <h2 id="releases-title">Releases</h2>
          </div>
          <ol className="panels release-list">
            {releases.map((rel) => (
              <li key={rel.name} className="release">
                <p className="release__n">
                  <time dateTime={rel.released} aria-label={`Released ${readable(rel.released)}`}>
                    <span className="release__n-word" aria-hidden="true">{rel.released.slice(0, 4)}</span>
                    <span className="release__n-num" aria-hidden="true">{monthDay(rel.released)}</span>
                  </time>
                </p>
                <div className="release__body">
                  <h3 className="release__name">
                    <a href={rel.home}>{rel.name}</a>
                  </h3>
                  <p className="sub release__sub">{rel.kind}</p>
                  <p className="release__line">{rel.line}</p>
                  {rel.parts && (
                    <ol className="release__parts" aria-label={`Packages in ${rel.name}`}>
                      {rel.parts.map((part) => (
                        <li key={part.name} className="part">
                          <a className="part__name" href={part.href}>
                            {part.name}
                          </a>
                          <span className="part__version osd-text">v{part.version}</span>
                          <span className="part__short">{part.short}</span>
                        </li>
                      ))}
                    </ol>
                  )}
                  <details className="more">
                    <summary className="more__summary">
                      <svg className="more__chevron" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                        <path d="M4 5.5 7 8.5l3-3" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      Read more
                    </summary>
                    <div className="more__body">
                      {rel.details.map((d) => (
                        <p key={d}>{d}</p>
                      ))}
                      {rel.parts?.map((part) => (
                        <p key={part.name}>
                          <strong>{part.name}.</strong>{" "}
                          {part.line}
                        </p>
                      ))}
                    </div>
                  </details>
                </div>
                <ul className="release__facts osd-text" aria-label="Release facts">
                  {rel.reading.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
                <ul className="release__links">
                  <li>
                    <a href={rel.home}>GitHub</a>
                  </li>
                  {rel.links.map((l) => (
                    <li key={l.href}>
                      <a href={l.href}>{l.label}</a>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        <section id="install" className="try container" aria-labelledby="install-title">
          <div className="section-head">
            <h2 id="install-title">Install one in a line</h2>
          </div>
          <Install />
        </section>

        <section id="origins" className="origins container" aria-labelledby="origins-title">
          <div className="section-head">
            <h2 id="origins-title">Where the parts came from</h2>
            <p className="section-head__note">
              Apps I run. The apps stay closed; the parts are open.
            </p>
          </div>
          <div className="origin-grid">
            {origins.map((o) => (
              <article key={o.name} className={`origin origin--${o.cel}`}>
                <div className="origin__cel">
                  <h3 className="origin__name">
                    <a href={o.href}>{o.name}</a>
                  </h3>
                  <p className="origin__host osd-text">{o.host}</p>
                </div>
                <div className="origin__body">
                  <p className="origin__line">{o.line}</p>
                  <ul className="origin__gave" aria-label={`Open-sourced from ${o.name}`}>
                    {o.gave.map((g) => (
                      <li key={g.name}>
                        <a href={g.href}>{g.name}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

      </main>
      <Footer />
      <ScrollMotion />
    </>
  );
}
