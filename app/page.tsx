import Grid from "./components/Grid";
import Hero from "./components/Hero";
import Projects from "./components/Projects";

export default function Home() {
  return (
    <main>
      <section>
        <Hero />
        <Grid />
        <Projects />
      </section>
    </main>
  );
}
