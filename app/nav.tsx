import { Mark } from "./mark";
import { GITHUB } from "./content";

export function Nav() {
  return (
    <header className="nav">
      <div className="container nav__row">
        <a className="nav__brand" href="/" aria-label="dxbh, home">
          <Mark />
          <span className="nav__word">dxbh</span>
        </a>
        <nav aria-label="Sections">
          <ul className="nav__links">
            <li><a href="/#episodes">Episodes</a></li>
            <li><a href="/#origins">Origins</a></li>
            <li className="nav__wide"><a href="/#install">Install</a></li>
            <li><a href={GITHUB}>GitHub</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
