import { Nav } from "./nav";
import { Footer } from "./footer";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="lost container">
        <p className="osd-text lost__osd" aria-hidden="true">404</p>
        <h1>Nothing here.</h1>
        <p>There is no page at this address.</p>
        <a className="btn btn--primary" href="/">Back to the releases</a>
      </main>
      <Footer />
    </>
  );
}
