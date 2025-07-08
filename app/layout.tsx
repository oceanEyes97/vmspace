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
  openGraph: {
    images: [
      {
        url: "https://vmspace.vercel.app/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "VM space default image",
      },
    ],
  },
  appleWebApp: {
    title: "VM Space",
    statusBarStyle: "black-translucent",
  },
  metadataBase: new URL("https://vmspace.vercel.app"),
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
      <head>
        <link
          rel="icon"
          type="image/png"
          href="/favicon-48x48.png"
          sizes="48x48"
        />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <meta name="mobile-web-app-capable" content="yes" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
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
