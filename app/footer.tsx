import { GITHUB } from "./content";
import { Mark } from "./mark";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p className="sub footer__preview">In progress</p>
        <p className="footer__statement">
          Proposing both Better Auth plugins upstream.
        </p>
        <p className="footer__bio">dxbh builds apps and gives away the parts that hold up.</p>
        <div className="footer__row">
          <a className="footer__brand" href="/" aria-label="dxbh, home">
            <Mark size={24} />
            <span>dxbh.dev</span>
          </a>
          <ul className="footer__links">
            <li><a href={GITHUB}>GitHub</a></li>
            <li><a href="https://ui.dxbh.dev">ui.dxbh.dev</a></li>
            <li><a href="https://skills.dxbh.dev">skills.dxbh.dev</a></li>
            <li><a href="https://www.npmjs.com/package/better-auth-plunk">npm</a></li>
            <li><a href="https://github.com/dxbh0517/dxbh.dev">This site&rsquo;s source</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
