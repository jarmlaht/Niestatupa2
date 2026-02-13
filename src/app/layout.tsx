import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Niestatupa",
  description: "Tervetuloa Niestatupaan!",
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
        <div className="site-root">
          <header className="site-header bg-gray-100 border-b border-gray-200 h-12 md:h-14">
            <div className="site-header-inner flex flex-row items-center justify-between h-full px-4 md:px-6">
              <nav className="p-0 m-0 flex items-center h-full" aria-label="Main navigation">
                <Link href="/">
                  <h2 className="header-title text-base md:text-lg font-bold m-0 mt-0 leading-none flex items-center h-full">Niestatupa</h2>
                </Link>
              </nav>
              <div className="flex items-center h-full">
                <span className="text-right text-xs md:text-sm text-gray-600 md:ml-8 md:pl-8 md:border-l md:border-gray-200 whitespace-nowrap leading-none">
                  Tunnelmallinen kohde Äkäslompolon ytimessä
                </span>
              </div>
            </div>
          </header>

          <div className="hero">
            <Image
              className="hero-img"
              src="/assets/Niestatupa.jpg"
              alt="Niestatupa main view"
              width={1200}
              height={800}
              loading="eager"
            />
          </div>

          <nav className="site-nav bg-gray-100 border-b border-gray-200" aria-label="Main navigation">
            <ul className="flex flex-col md:flex-row md:justify-between md:items-center m-0 p-0">
              <li className="w-full md:flex-1 text-center border-b border-gray-200 md:border-0"><a className="block font-bold py-4 text-gray-900" href="/welcome">TERVETULOA NIESTATUPAAN!</a></li>
              <li className="w-full md:flex-1 text-center border-b border-gray-200 md:border-0"><a className="block font-bold py-4 text-gray-900" href="/intro">Esittely</a></li>
              <li className="w-full md:flex-1 text-center border-b border-gray-200 md:border-0"><a className="block font-bold py-4 text-gray-900" href="/location">Sijainti ja kulkuyhteydet</a></li>
              <li className="w-full md:flex-1 text-center border-b border-gray-200 md:border-0"><a className="block font-bold py-4 text-gray-900" href="/activities">Aktiviteetit ja tapahtumat</a></li>
              <li className="w-full md:flex-1 text-center md:border-0"><a className="block font-bold py-4 text-gray-900" href="/reservations">Varauskalenteri ja yhteystiedot</a></li>
            </ul>
          </nav>

          <main className="site-main px-4 md:px-8">{children}</main>

          <footer className="site-footer">
            <div className="site-footer-inner">© {new Date().getFullYear()} Niestatupa</div>
          </footer>
        </div>
      </body>
    </html>
  );
}
