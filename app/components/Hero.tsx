import LampHero from "./ui/LampHero";

export default function Hero() {
  return (
    <section id="home">
      <LampHero
        preheading="Never Settling For Less"
        h1={`Building Modern UI/UX Experiences For The Web`}
        subtext="Hi! I'm Vladan, a Front End Developer | Web Designer based in Serbia."
      />
    </section>
  );
}
