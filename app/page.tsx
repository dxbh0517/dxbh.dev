import { episodes, origins } from "./content";
import { Install } from "./install";
import { Nav } from "./nav";
import { Footer } from "./footer";

export default function Home() {
  const latest = episodes[0];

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
              <a className="btn btn--quiet" href="#install">
                Install one
              </a>
            </div>
          </div>

          {/* The latest release as a title card on a CRT: type on two flat cels, nothing drawn. */}
          <figure className="crt" aria-label={`Now showing: episode ${Number(latest.n)}, ${latest.name}`}>
            <div className="crt__screen">
              <p className="osd osd--tl" aria-hidden="true">Now showing</p>
              <p className="osd osd--tr" aria-hidden="true">Ep {latest.n}</p>
              <p className="crt__episode" aria-hidden="true">Episode {Number(latest.n)}</p>
              <p className="crt__title" aria-hidden="true">{latest.name}</p>
              <ul className="crt__facts osd-text" aria-hidden="true">
                {latest.reading.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
              <p className="sub crt__sub" aria-hidden="true">
                {latest.subtitle}
              </p>
            </div>
          </figure>
        </section>

        <section id="releases" className="releases container" aria-labelledby="releases-title">
          <div className="section-head">
            <h2 id="releases-title">Previously on dxbh.dev</h2>
          </div>
          <ol className="panels release-list">
            {episodes.map((ep) => (
              <li key={ep.name} className="release">
                <p className="release__n" aria-label={`Episode ${Number(ep.n)}`}>
                  <span className="release__n-word" aria-hidden="true">Ep</span>
                  <span className="release__n-num" aria-hidden="true">{ep.n}</span>
                </p>
                <div className="release__body">
                  <h3 className="release__name">
                    <a href={ep.home}>{ep.name}</a>
                  </h3>
                  <p className="sub release__sub">{ep.subtitle}</p>
                  <p className="release__line">{ep.line}</p>
                </div>
                <ul className="release__facts osd-text" aria-label="Release facts">
                  <li>
                    Aired <time dateTime={ep.aired}>{ep.aired}</time>
                  </li>
                  {ep.reading.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
                <ul className="release__links">
                  <li>
                    <a href={ep.home}>GitHub</a>
                  </li>
                  {ep.links.map((l) => (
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
            <h2 id="install-title">Try this at home</h2>
          </div>
          <Install />
        </section>

        <section id="origins" className="origins container" aria-labelledby="origins-title">
          <div className="section-head">
            <h2 id="origins-title">Where the parts came from</h2>
            <p className="section-head__note">
              Three anime apps of mine. The apps stay closed; the parts are open.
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
    </>
  );
}
