import { episodes, origins } from "./content";
import { Install } from "./install";
import { Nav } from "./nav";
import { Footer } from "./footer";
import { Mark } from "./mark";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <section className="hero container" aria-labelledby="hero-title">
          <div className="hero__copy">
          <h1 id="hero-title">
            <ruby>
              Open-source<rt lang="ja" aria-hidden="true">オープンソース</rt>
            </ruby>{" "}
            parts from the apps I ship.
          </h1>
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
          <figure className="title-card" aria-label="Title card">
            <div className="title-card__top">
              <span className="title-card__seal" aria-hidden="true">
                <Mark size={22} />
              </span>
              <p className="title-card__title" lang="ja" aria-label="開発日誌">
                {Array.from("開発日誌").map((ch, i) => (
                  <span key={i} aria-hidden="true" style={{ "--i": i } as React.CSSProperties}>
                    {ch}
                  </span>
                ))}
              </p>
            </div>
            <figcaption className="title-card__caption">
              <span className="title-card__gloss">Kaihatsu nisshi, a dev diary</span>
              <span className="title-card__aired measured">
                {episodes.length} episodes aired
              </span>
            </figcaption>
          </figure>
        </section>

        <section id="episodes" className="episodes container" aria-labelledby="episodes-title">
          <div className="section-head">
            <h2 id="episodes-title">Episode guide</h2>
            <p className="subtitle" lang="ja">エピソード一覧</p>
          </div>
          <ol className="panels episode-list">
            {episodes.map((ep) => (
              <li key={ep.name} className="episode">
                <p className="episode__n measured" aria-label={`Episode ${Number(ep.n)}`}>
                  <span aria-hidden="true">第{Number(ep.n)}話</span>
                </p>
                <div className="episode__body">
                  <h3 className="episode__name"><a href={ep.home}>{ep.name}</a></h3>
                  <p className="episode__ja">
                    <span lang="ja">「{ep.ja}」</span>
                    <span className="episode__reading">{ep.jaReading}</span>
                  </p>
                  <p className="episode__line">{ep.line}</p>
                </div>
                <ul className="episode__reading-list measured" aria-label="Release facts">
                  <li className="episode__aired">
                    <span lang="ja" className="episode__aired-label">放送日</span>{" "}
                    <time dateTime={ep.aired}>{ep.aired}</time>
                  </li>
                  {ep.reading.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
                <ul className="episode__links">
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

        <section id="origins" className="origins container" aria-labelledby="origins-title">
          <div className="section-head">
            <h2 id="origins-title">Where the parts came from</h2>
            <p className="section-head__note">
              Three anime apps of mine. The apps stay closed; what they taught me is open.
            </p>
          </div>
          <div className="panels origin-grid">
            {origins.map((o) => (
              <article key={o.name} className="origin">
                <p className="origin__kanji" lang="ja" aria-hidden="true">
                  {o.kanji}
                </p>
                <p className="origin__gloss">{o.kanjiGloss}</p>
                <h3 className="origin__name">
                  <a href={o.href}>{o.name}</a>
                </h3>
                <p className="origin__line">{o.line}</p>
                <p className="origin__gave-label">Open-sourced from it</p>
                <ul className="origin__gave measured">
                  {o.gave.map((g) => (
                    <li key={g.name}>
                      <a href={g.href}>{g.name}</a>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="install" className="try container" aria-labelledby="install-title">
          <div className="section-head">
            <h2 id="install-title">Install one in a line</h2>
            <p className="subtitle" lang="ja">一行で導入</p>
          </div>
          <Install />
        </section>
      </main>
      <Footer />
    </>
  );
}
