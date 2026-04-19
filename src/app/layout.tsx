import type { Metadata } from "next";
import { Manrope, Syne } from "next/font/google";
import "./globals.css";

const displayFont = Syne({
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-display"
});

const bodyFont = Manrope({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-body"
});

export const metadata: Metadata = {
  title: "PT Citra Investama Palapa | Venture Capital",
  description:
    "PT Citra Investama Palapa is a venture capital firm that invests in high-potential companies with structured operational support and disciplined governance.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "PT Citra Investama Palapa | Venture Capital",
    description:
      "Modern venture capital with structured operational support and disciplined governance.",
    type: "website"
  },
  icons: {
    icon: "/portraits/logo.svg",
    apple: "/portraits/logo.png"
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${displayFont.variable} ${bodyFont.variable} scroll-smooth dark`}
    >
      <body className="bg-sand font-body text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
