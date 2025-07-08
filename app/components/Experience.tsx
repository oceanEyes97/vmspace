import { workExperience } from "@/data";
import { Button } from "./ui/MovingBoarders";
import Image from "next/image";

export default function Experience() {
  return (
    <section id="experience" className="bg-richBlack py-20">
      <section className="mx-auto max-w-7xl px-8">
        <h3 className="font-geist to-celestialBlue mb-32 bg-gradient-to-br from-white bg-clip-text text-center text-4xl font-bold tracking-tight text-transparent md:text-5xl">
          Work Experience
        </h3>
        <section className="mx-auto grid grid-cols-1 justify-center gap-10 md:grid-cols-4">
          {workExperience.map((card) => (
            <Button
              key={card.id}
              //   random duration will be fun , I think , may be not
              duration={Math.floor(Math.random() * 10000) + 10000}
              borderRadius="1.75rem"
              style={{
                //   add these two
                //   you can generate the color from here https://cssgradient.io/
                background: "rgb(2,6,24)",
                backgroundColor:
                  "linear-gradient(90deg,rgba(2, 6, 24, 1) 0%, rgba(5, 152, 206, 1) 100%)",
                // add this border radius to make it more rounded so that the moving border is more realistic
                borderRadius: `calc(1.75rem* 0.96)`,
              }}
              // remove bg-white dark:bg-slate-900
              className="min-h-60 border-white/50 text-white"
            >
              <section className="my-auto flex flex-col gap-4 p-3 py-6 md:flex-row">
                {/* Reflective light overlay */}
                <section className="pointer-events-none absolute inset-0 z-0 before:absolute before:inset-0 before:bg-gradient-to-tr before:from-white/10 before:via-transparent before:to-white/10" />
                <Image
                  width={500}
                  height={500}
                  src={card.thumbnail}
                  alt={card.thumbnail}
                  className="h-20 w-20 self-start md:self-center"
                />
                <section className="">
                  <h1 className="font-geist text-start text-xl font-bold md:text-2xl">
                    {card.title}
                  </h1>
                  <p className="text-white-100 font-geist-mono mt-3 text-start font-semibold">
                    {card.desc}
                  </p>
                </section>
              </section>
            </Button>
          ))}
        </section>
      </section>
    </section>
  );
}
