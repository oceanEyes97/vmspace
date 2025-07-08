import { FaLocationArrow } from "react-icons/fa";
import MagicButton from "./MagicButton";
import { socialMedia } from "@/data";
import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="bg-richBlack relative w-full overflow-hidden pt-20 pb-10"
      id="contact"
    >
      {/* Background grid layer */}
      <div className="bg-footer-grid absolute inset-0 z-0 opacity-50" />

      {/* Main content */}
      <div className="flex flex-col items-center px-4">
        <h3 className="font-geist to-celestialBlue mb-32 bg-gradient-to-br from-white bg-clip-text text-center text-4xl font-bold tracking-tight text-transparent md:text-5xl">
          Ready To Take Your Brand To The Next Level?
        </h3>
        <p className="font-geist-mono mt-8 text-center text-white">
          Reach out to me today and let&apos;s discuss how I can help you
          achieve your goals.
        </p>
        <a href="mailto:vladan.mladenov@gmail.com">
          <MagicButton
            title="Let's get in touch"
            icon={<FaLocationArrow />}
            position="right"
          />
        </a>
      </div>

      {/* Bottom Row */}
      <div className="mt-16 flex flex-col items-center justify-between gap-6 px-6 md:flex-row md:px-16">
        <p className="font-geist-mono text-base text-white md:text-base">
          © 2025 Vladan Mladenov
        </p>

        <div className="z-[70] flex items-center gap-6 md:gap-3">
          {socialMedia.map(({ id, icon: Icon, link }) => (
            <Link
              key={id}
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-celestialBlue mx-auto flex h-10 w-10 items-center justify-center text-white transition"
            >
              <Icon size={22} />
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
