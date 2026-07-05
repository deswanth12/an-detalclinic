import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gnanapriyadentalhospital.com"),
  title: {
    default: "Gnanapriya Dental Hospital | Best Dental Hospital in Tirupati",
    template: "%s | Gnanapriya Dental Hospital"
  },
  description:
    "Gnanapriya Dental Hospital in Tirupati offers advanced root canal treatment, dental implants, teeth whitening, braces, pediatric dentistry, and emergency dental care.",
  keywords: [
    "Best Dental Hospital in Tirupati",
    "Dentist in Tirupati",
    "Dental Clinic Near Me",
    "Root Canal Treatment Tirupati",
    "Dental Implants Tirupati",
    "Teeth Whitening Tirupati",
    "Gnanapriya Dental Hospital"
  ],
  openGraph: {
    title: "Gnanapriya Dental Hospital | Advanced Dental Care in Tirupati",
    description:
      "Premium family and cosmetic dentistry with modern technology, compassionate care, and easy WhatsApp appointment booking.",
    url: "https://gnanapriyadentalhospital.com",
    siteName: "Gnanapriya Dental Hospital",
    locale: "en_IN",
    type: "website"
  },
  alternates: {
    canonical: "/"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}
