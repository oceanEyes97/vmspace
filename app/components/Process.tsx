"use client";
import React from "react";
import { AnimatePresence, motion } from "motion/react";
import { CanvasRevealEffect } from "./ui/CanvasRevealEffect";
export default function Process() {
  return (
    <section id="process" className="bg-richBlack py-20">
      <section className="px-6">
        <h3 className="font-geist to-celestialBlue mb-32 bg-gradient-to-br from-white bg-clip-text text-center text-4xl font-bold tracking-tight text-transparent md:text-5xl">
          My Process
        </h3>
        <section className="my-20 grid w-full grid-cols-1 items-center justify-center gap-4 lg:grid-cols-3">
          {/* add des prop */}
          <Card
            title="Planning & Design"
            icon={<AceternityIcon order="Phase 1" />}
            des="Bassed on the project branding and goal, i will create a design in Figma so that we can get a good visual understanding of the project. Once the direction is approved we can do revisions based on your project needs."
          >
            <CanvasRevealEffect
              animationSpeed={5.1}
              // add these classed for the border rounded overflowing -> rounded-3xl overflow-hidden
              containerClassName="bg-oxfordBlue rounded-3xl overflow-hidden"
              colors={[
                // change the colors of the
                [5, 152, 206],
                [16, 27, 50],
              ]}
            />
          </Card>
          <Card
            title="Development & Progress Update"
            icon={<AceternityIcon order="Phase 2" />}
            des="Once the design and direction are finish, i can continue with my project code setup and start developing your brand. If you like, we can schedule a quick meet for progress updates. Once the coding is done for the project, we will schedule one approval meeting to see how the project looks like."
          >
            <CanvasRevealEffect
              animationSpeed={3}
              // change bg-black to bg-pink-900
              containerClassName="bg-richBlack rounded-3xl overflow-hidden"
              colors={[
                // change the colors of the
                [5, 152, 206],
                [188, 221, 252],
              ]}
              dotSize={2}
            />
          </Card>
          <Card
            title="Project Automation & Launch"
            icon={<AceternityIcon order="Phase 3" />}
            des="Finally, when the project is visually done, all that is left is to deploy it to the web. I like to automate the deployment by setting up GitHub actions (CI/CD) that do all the depoyment and building, so that the next time you need a change or update on the project, it will be delivered fast with minimal downtime (less then 5 min)."
          >
            <CanvasRevealEffect
              animationSpeed={3}
              containerClassName="bg-gradient-r from-richBlack via-transparent to-celestialBlue rounded-3xl overflow-hidden"
              colors={[
                // change the colors of the
                [5, 152, 206],
                [188, 221, 252],
              ]}
            />
          </Card>
        </section>
      </section>
    </section>
  );
}

export function Card({
  title,
  icon,
  children,
  // add this one for the desc
  des,
}: {
  title: string;
  icon: React.ReactNode;
  children?: React.ReactNode;
  des: string;
}) {
  const [hovered, setHovered] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      // change h-[30rem] to h-[35rem], add rounded-3xl
      className="group/canvas-card relative mx-auto flex w-full max-w-sm cursor-pointer items-center justify-center rounded-3xl border border-white/20 p-4 lg:h-[35rem]"
      style={{
        //   add these two
        //   you can generate the color from here https://cssgradient.io/
        background: "rgb(4,7,29)",
        backgroundColor:
          "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
      }}
    >
      {/* change to h-10 w-10 , add opacity-30  */}
      <Icon className="absolute -top-3 -left-3 h-10 w-10 text-white opacity-50" />
      <Icon className="absolute -bottom-3 -left-3 h-10 w-10 text-white opacity-50" />
      <Icon className="absolute -top-3 -right-3 h-10 w-10 text-white opacity-50" />
      <Icon className="absolute -right-3 -bottom-3 h-10 w-10 text-white opacity-50" />

      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 h-full w-full"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-20 px-10">
        <div
          // add this for making it center
          // absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]
          className="absolute top-[50%] left-[50%] mx-auto flex min-w-40 translate-x-[-50%] translate-y-[-50%] items-center justify-center text-center text-white transition duration-200 group-hover/canvas-card:-translate-y-4 group-hover/canvas-card:opacity-0"
        >
          {icon}
        </div>
        <h4
          // change text-3xl, add text-center
          className="font-geist relative z-10 mt-4 text-center text-3xl font-bold text-white opacity-0 transition duration-200 group-hover/canvas-card:-translate-y-2 group-hover/canvas-card:text-white group-hover/canvas-card:opacity-100"
        >
          {title}
        </h4>
        {/* add this one for the description */}
        <p className="font-geist-mono relative z-10 mt-4 text-center text-sm font-semibold opacity-0 transition duration-200 group-hover/canvas-card:-translate-y-2 group-hover/canvas-card:text-white group-hover/canvas-card:opacity-100">
          {des}
        </p>
      </div>
    </div>
  );
}

export function AceternityIcon({ order }: { order: string }) {
  return (
    <section className="mt-10 flex w-full max-w-lg items-center justify-center">
      <button className="font-geist-mono relative inline-flex h-12 w-full overflow-hidden rounded-3xl p-0.5 md:w-60">
        {/* spinning conic gradient border */}
        <span className="bg-btnBorderGradient absolute inset-[-1000%] animate-[spin_2s_linear_infinite]" />

        {/* inner content */}
        <span
          className={`inline-flex h-full w-full items-center justify-center gap-2 rounded-3xl bg-slate-950 px-7 text-sm font-medium text-white backdrop-blur-3xl`}
        >
          {order}
        </span>
      </button>
    </section>
  );
}

export function Icon({ className, ...rest }: any) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth="1.5"
      stroke="currentColor"
      className={className}
      {...rest}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
    </svg>
  );
}
