import { testimonials } from "@/data/index";
import { InfiniteMovingCards } from "./ui/InfiniteCards";
export default function Refrences() {
  return (
    <section id="refrences" className="bg-richBlack py-20">
      <div className="mx-auto max-w-7xl px-4">
        <h3 className="font-geist to-celestialBlue mb-32 bg-gradient-to-br from-white bg-clip-text text-center text-4xl font-bold tracking-tight text-transparent md:text-5xl">
          I&apos;ll Let Others Speek For My Work
        </h3>
        {/** infinite cards go here to be maped over */}
        <InfiniteMovingCards
          items={testimonials}
          direction="left"
          speed="normal"
          pauseOnHover={true}
        />
      </div>
    </section>
  );
}
