import type { Metadata } from "next";
import Image from "next/image";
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
          <header className="site-header">
            <div className="site-header-inner">
              <h1 className="site-title">Niestatupa</h1>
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

          <nav className="site-nav" aria-label="Main navigation">
            <ul>
              <li><a href="/welcome">TERVETULOA NIESTATUPAAN!</a></li>
              <li><a href="/intro">Esittely</a></li>
              <li><a href="/location">Sijainti ja kulkuyhteydet</a></li>
              <li><a href="/activities">Aktiviteetit ja tapahtumat</a></li>
              <li><a href="/reservations">Varauskalenteri ja yhteystiedot</a></li>
            </ul>
          </nav>

          <main className="site-main">{children}</main>

          <footer className="site-footer">
            <div className="site-footer-inner">© {new Date().getFullYear()} Niestatupa</div>
          </footer>
        </div>
      </body>
    </html>
  );
}
