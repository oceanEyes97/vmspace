import Experience from "./components/Experience";
import Grid from "./components/Grid";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Refrences from "./components/Refrences";

export default function Home() {
  return (
    <main>
      <section className="overflow-clip">
        <Hero />
        <Grid />
        <Projects />
        <Refrences />
        <Experience />
      </section>
    </main>
  );
}
