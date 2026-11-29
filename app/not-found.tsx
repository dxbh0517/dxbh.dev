import { Nav } from "./nav";
import { Footer } from "./footer";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="lost container">
        <p className="lost__kanji" lang="ja" aria-hidden="true">迷子</p>
        <h1>This page wandered off.</h1>
        <p>Maigo means a lost child. Nothing lives at this address.</p>
        <a className="btn btn--primary" href="/">Back to the episode guide</a>
      </main>
      <Footer />
    </>
  );
}
