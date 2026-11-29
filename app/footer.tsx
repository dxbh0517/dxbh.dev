import { GITHUB } from "./content";
import { Mark } from "./mark";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer__preview" lang="ja">次回予告</p>
        <p className="footer__statement">
          Next time: the AniList provider, proposed upstream to Better Auth.
        </p>
        <div className="footer__row">
          <a className="footer__brand" href="/" aria-label="dxbh, home">
            <Mark size={24} />
            <span>dxbh.dev</span>
          </a>
          <ul className="footer__links">
            <li><a href={GITHUB}>GitHub</a></li>
            <li><a href="https://ui.dxbh.dev">ui.dxbh.dev</a></li>
            <li><a href="https://www.npmjs.com/package/better-auth-anilist">npm</a></li>
            <li><a href="https://github.com/dxbh0517/dxbh.dev">This site&rsquo;s source</a></li>
          </ul>
          <p className="footer__signoff">
            <span aria-hidden="true">(・ω・)ノ </span>See you next episode.
          </p>
        </div>
      </div>
    </footer>
  );
}
