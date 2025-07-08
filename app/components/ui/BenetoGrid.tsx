// app/components/BentoGrid.tsx
"use client";

import { useState } from "react";
import { cn } from "@/utils/cn";
import GridGlobe from "./GridGlobe";
import Lottie from "react-lottie";
import animationData from "@/data/confetti.json";
import { IoCopyOutline } from "react-icons/io5";
import MagicButton from "../MagicButton";
import { BackgroundGradientAnimation } from "./GradientBG";
import { FaReact, FaFigma } from "react-icons/fa";
import {
  SiTypescript,
  SiNextdotjs,
  SiJavascript,
  SiTailwindcss,
} from "react-icons/si";
import Image from "next/image";
export function BentoGrid({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "mx-auto grid w-full max-w-7xl px-7",
        "grid-cols-1 md:grid-cols-3",
        "md:auto-rows-[17rem]", // mimic original Aceternity style
        "gap-4 lg:gap-6",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function BentoItem({
  id,
  className,
  title,
  description,
  img,
  spareImg,
}: {
  id?: number;
  className?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  img?: string;
  spareImg?: string;
}) {
  const techStackLeft = [
    <FaReact className="text-celestialBlue h-5 w-5 md:h-6 md:w-6" />,
    <SiTailwindcss className="text-celestialBlue h-5 w-5 md:h-6 md:w-6" />,
    <SiNextdotjs className="h-5 w-5 text-white md:h-6 md:w-6" />,
  ];

  const techStackRight = [
    <SiTypescript className="text-celestialBlue h-5 w-5 md:h-6 md:w-6" />,
    <SiJavascript className="h-5 w-5 text-yellow-300 md:h-6 md:w-6" />,
    <FaFigma className="h-5 w-5 text-white md:h-6 md:w-6" />,
  ];
  const [copied, setCopied] = useState(false);

  const defaultOptions = {
    loop: copied,
    autoplay: copied,
    animationData,
    rendererSettings: { preserveAspectRatio: "xMidYMid slice" },
  };

  const handleCopy = () => {
    navigator.clipboard.writeText("vladan.mladenov@gmail.com");
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 4000);
  };

  // 🧠 Grid layout logic per item ID
  const getGridClasses = (id?: number) => {
    switch (id) {
      case 1:
        return "md:col-span-2 md:row-span-2"; // Main laptop image
      case 2:
        return "md:col-span-1 md:row-span-1"; // Globe
      case 3:
        return "md:col-span-1 md:row-span-1"; // Tech stack
      case 4:
        return "md:col-span-1 md:row-span-1"; // Passion
      case 5:
        return "md:col-span-2 md:row-span-2"; // current work
      case 6:
        return "md:col-span-1 md:row-span-1"; // CTA
      default:
        return "";
    }
  };

  return (
    <div
      className={cn(
        "group bg-richBlack border-celestialBlue relative flex flex-col justify-between overflow-hidden rounded-3xl border-2",
        "min-h-[180px] md:min-h-[200px] lg:min-h-[240px]",
        getGridClasses(id),
        className,
      )}
      style={{
        background:
          "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
      }}
    >
      {/* Background images */}
      {img && (
        <Image
          src={img}
          width={500}
          height={500}
          alt="main"
          className="absolute inset-0 z-0 h-full w-full object-cover opacity-60"
        />
      )}
      {spareImg && (
        <Image
          src={spareImg}
          width={500}
          height={500}
          alt="overlay"
          className={cn(
            id === 5
              ? "absolute right-0 z-0 w-full object-contain opacity-40"
              : "absolute right-0 bottom-0 z-0 w-60 opacity-40",
          )}
        />
      )}

      {/* Gradient animation for special card */}
      {id === 6 && (
        <div className="absolute inset-0 z-10">
          <BackgroundGradientAnimation
            gradientBackgroundStart="#020618"
            gradientBackgroundEnd="#020618"
            firstColor="5, 152, 206"
            secondColor="5, 152, 206"
            thirdColor="188, 221, 252"
            fourthColor="255, 255, 255"
            fifthColor="16, 27, 50"
            pointerColor="5, 152, 206"
            blendingValue="screen"
            containerClassName="h-full w-full rounded-3xl "
            className="rounded-3xl"
          />
        </div>
      )}

      {/* Content block */}
      <div
        className={cn(
          "relative z-10 flex h-full flex-col justify-between p-4 transition-transform duration-300 group-hover:translate-x-2 md:p-6",
          id === 6 && "items-center text-center",
        )}
      >
        {title && (
          <h3 className="font-geist z-10 text-lg leading-snug font-bold text-white md:text-xl lg:text-2xl">
            {title}
          </h3>
        )}
        {/* Description */}
        {description && (
          <p className="font-geist-mono mb-2 max-w-48 text-sm text-white/80">
            {description}
          </p>
        )}

        {/* Title */}

        {/* Special Elements */}
        {id === 2 && <GridGlobe />}
        {id === 3 && (
          <div className="absolute top-10 right-4 z-10 flex gap-6 lg:gap-6">
            <div className="flex translate-x-2 flex-col gap-2 lg:gap-3">
              {techStackLeft.map((Icon, i) => (
                <span key={i} className="rounded-lg bg-[#10132E] p-2">
                  {Icon}
                </span>
              ))}
            </div>
            <div className="mt-6 flex -translate-x-2 flex-col gap-2 lg:mt-8 lg:gap-3">
              {techStackRight.map((Icon, i) => (
                <span key={i} className="rounded-lg bg-[#10132E] p-2">
                  {Icon}
                </span>
              ))}
            </div>
          </div>
        )}

        {id === 6 && (
          <div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-4 px-4 py-6 text-center">
            <MagicButton
              title={copied ? "Email Is Copied!" : "Copy My E-mail"}
              icon={<IoCopyOutline />}
              position="left"
              handleClick={handleCopy}
              otherClasses="!bg-[#161A31] text-sm px-4 py-2 rounded-md"
            />
            <div className="pointer-events-none absolute right-0 bottom-2 md:right-4">
              <Lottie options={defaultOptions} height={100} width={240} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
