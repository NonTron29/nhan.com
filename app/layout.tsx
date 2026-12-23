import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/layout/SiteHeader";
import { profile } from "@/data/profile";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: { default: "Nhan Tran | Software & Machine Learning", template: "%s | Nhan Tran" },
  description: "Nhan Tran is a Johns Hopkins computer science student exploring software engineering, machine learning, and technology for medicine.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        {children}
        <footer className="container site-footer">
          <span>Nhan Tran <span aria-hidden="true">/</span> Software &amp; research</span>
          <a href={`mailto:${profile.email}`}>Let’s connect <span aria-hidden="true">↗</span></a>
        </footer>
      </body>
    </html>
  );
}
