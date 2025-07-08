import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { FloatingDock } from "./components/ui/FloatingDock";
import {
  VMAbout,
  VMIcon,
  VMProcess,
  VMProjects,
  VMRefrence,
  VMWork,
} from "./components/Icon/VMIcons";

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
  description: "Personal Frontend Developer portfolio for Vladan Mladenov",
};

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
          <FloatingDock
            items={[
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
            ]}
          />
        </section>
        {children}
      </body>
    </html>
  );
}
