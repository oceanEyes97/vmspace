import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { FloatingDock } from "./components/ui/FloatingDock";
import {
  VMAbout,
  VMContact,
  VMIcon,
  VMProcess,
  VMProjects,
  VMRefrence,
  VMWork,
} from "./components/Icon/VMIcons";
import Footer from "./components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VM Space",
  description: `Hi! I'm Vladan, a Front End Developer | Web Designer based in Serbia with expertise in Next.js and Tailwind CSS.I've successfully launched multiple web applications and i have a
  proven ability to manage projects and engage collaboratively.`,
};
const navLinks = [
  {
    title: "Home",
    href: "/#home",
    icon: <VMIcon />,
  },
  {
    title: "About",
    href: "/#about",
    icon: <VMAbout />,
  },
  {
    title: "Projects",
    href: "/#projects",
    icon: <VMProjects />,
  },
  {
    title: "Refrences",
    href: "/#refrences",
    icon: <VMRefrence />,
  },
  {
    title: "Work Experience",
    href: "/#experience",
    icon: <VMWork />,
  },
  {
    title: "My Process",
    href: "/#process",
    icon: <VMProcess />,
  },
  {
    title: "Reach Out",
    href: "/#contact",
    icon: <VMContact />,
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <section className="fixed right-6 bottom-6 z-[70] flex w-full justify-end md:mx-auto md:justify-center">
          <FloatingDock items={navLinks} />
        </section>
        {children}
        <Footer />
      </body>
    </html>
  );
}
