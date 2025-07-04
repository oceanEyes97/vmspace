import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { FloatingDock } from "./components/ui/FloatingDock";
import VMIcon from "./components/Icon/VMIcon";
import VMAbout from "./components/Icon/VMAbout";
import VMProjects from "./components/Icon/VMProjects";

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
            ]}
          />
        </section>
        {children}
      </body>
    </html>
  );
}
