"use client";

import React from "react";

export default function MagicButton({
  title,
  icon,
  position,
  handleClick,
  otherClasses,
}: {
  title: string;
  icon: React.ReactNode;
  position: "left" | "right";
 handleClick?: () => void;
  otherClasses?: string;
}) {
  return (
    <section className="mt-10 flex w-full max-w-lg items-center justify-center">
      <button
        onClick={handleClick}
        className="relative font-geist-mono inline-flex h-12 w-full md:w-60 md:mt-10 overflow-hidden rounded-lg p-0.5 focus:outline-none"
      >
        <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-btnBorderGradient" />

        <span
          className={`inline-flex h-full w-full cursor-pointer items-center justify-center rounded-lg
         bg-slate-950 px-7 text-sm font-medium text-white backdrop-blur-3xl gap-2 ${otherClasses}`}
        >
          {position === "left" && icon}
          {title}
          {position === "right" && icon}
        </span>
      </button>
    </section>
  );
}
