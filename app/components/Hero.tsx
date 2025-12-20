import LampHero from "./ui/LampHero";

export default function Hero() {
  return (
    <section id="home">
      <LampHero
        preheading="Never Settling For Less"
        h1={`Building Modern UI/UX Experiences For The Web`}
        subtext="Spinning up your next digital reality."
      />
    </section>
  );
}
