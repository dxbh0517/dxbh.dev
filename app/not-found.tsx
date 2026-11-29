import { Nav } from "./nav";
import { Footer } from "./footer";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="lost container">
        <p className="osd-text lost__osd" aria-hidden="true">No signal</p>
        <h1>This tape is blank.</h1>
        <p>Nothing was recorded at this address.</p>
        <a className="btn btn--primary" href="/">Back to every release</a>
      </main>
      <Footer />
    </>
  );
}
