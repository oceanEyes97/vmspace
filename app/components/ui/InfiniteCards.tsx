"use client";

import { cn } from "@/utils/cn";
import Image from "next/image";
import React, { useEffect, useState } from "react";

export const InfiniteMovingCards = ({
  items,
  direction = "left",
  speed = "fast",
  pauseOnHover = true,
  className,
}: {
  items: {
    quote: string;
    name: string;
    title: string;
    avatar?: string; // optional avatar image
    link?: string; // optional profile link
  }[];
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  className?: string;
}) => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const scrollerRef = React.useRef<HTMLUListElement>(null);

  useEffect(() => {
    addAnimation();
  }, []);
  const [start, setStart] = useState(false);
  function addAnimation() {
    if (containerRef.current && scrollerRef.current) {
      const scrollerContent = Array.from(scrollerRef.current.children);

      scrollerContent.forEach((item) => {
        const duplicatedItem = item.cloneNode(true);
        if (scrollerRef.current) {
          scrollerRef.current.appendChild(duplicatedItem);
        }
      });

      getDirection();
      getSpeed();
      setStart(true);
    }
  }
  const getDirection = () => {
    if (containerRef.current) {
      if (direction === "left") {
        containerRef.current.style.setProperty(
          "--animation-direction",
          "forwards",
        );
      } else {
        containerRef.current.style.setProperty(
          "--animation-direction",
          "reverse",
        );
      }
    }
  };
  const getSpeed = () => {
    if (containerRef.current) {
      if (speed === "fast") {
        containerRef.current.style.setProperty("--animation-duration", "20s");
      } else if (speed === "normal") {
        containerRef.current.style.setProperty("--animation-duration", "40s");
      } else {
        containerRef.current.style.setProperty("--animation-duration", "80s");
      }
    }
  };
  return (
    <div
      ref={containerRef}
      className={cn(
        "scroller relative z-20 max-w-7xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]",
        className,
      )}
    >
      <ul
        ref={scrollerRef}
        className={cn(
          "flex w-max min-w-full shrink-0 flex-nowrap gap-4 py-4",
          start && "animate-scroll",
          pauseOnHover && "hover:[animation-play-state:paused]",
        )}
      >
        {items.map((item, idx) => (
          <li
            className="border-celestialBlue/50 relative flex w-[23rem] max-w-full shrink-0 flex-col justify-between overflow-hidden rounded-2xl border bg-[linear-gradient(90deg,rgba(4,7,29,1),rgba(12,14,35,1))] px-8 py-6 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)] md:w-xl"
            key={idx}
          >
            {/* Reflective light overlay */}
            <div className="pointer-events-none absolute inset-0 z-0 before:absolute before:inset-0 before:bg-gradient-to-tr before:from-white/7.5 before:via-transparent before:to-white/7.5" />

            <blockquote className="relative z-10 flex h-full flex-col justify-between">
              <div
                aria-hidden="true"
                className="user-select-none pointer-events-none absolute -top-0.5 -left-0.5 -z-1 h-[calc(100%_+_4px)] w-[calc(100%_+_4px)]"
              ></div>
              <span className="font-geist text-uranianBlue relative z-20 text-sm leading-[1.6] font-bold">
                {item.quote}
              </span>
              <div className="hover:via-trasparent relative z-20 mt-6 flex cursor-pointer items-center gap-3 rounded-xl p-1 hover:bg-gradient-to-r hover:from-transparent hover:to-white/5">
                {item.avatar && (
                  <Image
                    width={500}
                    height={500}
                    src={item.avatar}
                    alt={item.name}
                    className="h-10 w-10 rounded-full border border-white/20 object-cover"
                  />
                )}
                <div className="font-geist flex flex-col gap-0.5">
                  {item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-celestialBlue text-sm font-medium hover:underline"
                    >
                      {item.name}
                    </a>
                  ) : (
                    <span className="font-geist text-sm font-medium text-white">
                      {item.name}
                    </span>
                  )}
                  <span className="font-geist-mono text-xs text-neutral-400">
                    {item.title}
                  </span>
                </div>
              </div>
            </blockquote>
          </li>
        ))}
      </ul>
    </div>
  );
};
