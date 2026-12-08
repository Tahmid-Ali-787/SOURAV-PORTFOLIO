import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Manrope, Playfair_Display } from "next/font/google";
import CustomCursor from "@/components/CustomCursor";
import { site } from "@/data/content";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: "Sarwar Ahmed Sourav — CSE Undergraduate & Aspiring Web Developer",
  description:
    "The portfolio of Sarwar Ahmed Sourav, a third-year Computer Science and Engineering student in Bangladesh, exploring web development, programming, and thoughtful digital experiences.",
  keywords: [
    "Sarwar Ahmed Sourav",
    "CSE student portfolio",
    "web developer portfolio",
    "frontend developer",
    "Computer Science and Engineering",
    "Habiganj",
    "Bangladesh",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Sarwar Ahmed Sourav — CSE Undergraduate & Aspiring Web Developer",
    description:
      "Building ideas and engineering digital experiences. A student portfolio spanning web development, programming, and creative problem-solving.",
    siteName: `${site.name} — Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: "Sarwar Ahmed Sourav — CSE Undergraduate & Aspiring Web Developer",
    description:
      "Building ideas and engineering digital experiences. A student portfolio spanning web development, programming, and creative problem-solving.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#4A101C",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: "Computer Science and Engineering Student",
  description:
    "Third-year Computer Science and Engineering student and aspiring web developer based in Habiganj, Bangladesh.",
  email: site.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Habiganj",
    addressCountry: "BD",
  },
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "Metropolitan University, Bangladesh",
    },
    {
      "@type": "EducationalOrganization",
      name: "BAF Shaheen College, Shamshernagar",
    },
  ],
  knowsAbout: [
    "Web Development",
    "HTML",
    "CSS",
    "JavaScript",
    "C++",
    "Computer Science",
    "Artificial Intelligence",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${manrope.variable} ${jetbrains.variable}`}
    >
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <CustomCursor />
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
