import type { Metadata } from "next";
import { contact, skills } from "@/data/portfolio";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://ganesh-portfolio.vercel.app");

const pageTitle =
  "Venkata Sai Ganesh Vandana (Vandana Ganesh) | Backend Developer";
const pageDescription =
  "Portfolio of Venkata Sai Ganesh Vandana (Vandana Venkata Sai Ganesh / Ganesh Vandana) — Python & FastAPI Backend Developer building payment SDKs and transit APIs.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: pageTitle,
  description: pageDescription,
  keywords: [
    "Venkata Sai Ganesh Vandana",
    "Vandana Venkata Sai Ganesh",
    "Ganesh Vandana",
    "Vandana Ganesh",
    "Venkata Sai Ganesh",
    "Ganesh Vandana Backend Developer",
    "Vandana Ganesh Portfolio",
    "Backend Developer",
    "Python Developer",
    "FastAPI Developer",
    "Payment Gateway Integration",
    "Payment SDK",
    "Payment SDK Backend",
    "Metro Reconciliation",
    "TSavaari",
    "DTVM",
    "Syneros Technologies",
    ...skills,
  ],
  authors: [{ name: "Venkata Sai Ganesh Vandana", url: siteUrl }],
  creator: "Venkata Sai Ganesh Vandana",
  publisher: "Venkata Sai Ganesh Vandana",
  alternates: {
    canonical: "/",
  },
  verification: {
    google:
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
      "mHcoPE4OZgJs8kPKBVTAHWoL272dmVp041EiMdtXMW8",
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: "/",
    siteName: "Venkata Sai Ganesh Vandana",
    locale: "en_US",
    type: "profile",
    firstName: "Venkata Sai Ganesh",
    lastName: "Vandana",
    username: "GaneshVandana",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Venkata Sai Ganesh Vandana — Python & FastAPI Backend Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Venkata Sai Ganesh Vandana",
      alternateName: [
        "Vandana Venkata Sai Ganesh",
        "Ganesh Vandana",
        "Vandana Ganesh",
        "Venkata Sai Ganesh",
        "Ganesh",
      ],
      givenName: "Venkata Sai Ganesh",
      familyName: "Vandana",
      jobTitle: "Software Developer — Python & FastAPI Backend Engineer",
      description: pageDescription,
      url: siteUrl,
      email: `mailto:${contact.email}`,
      worksFor: {
        "@type": "Organization",
        name: "Syneros Technologies Pvt Ltd",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "GMR Institute of Technology",
      },
      knowsAbout: skills,
      sameAs: [contact.github, contact.linkedin],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Venkata Sai Ganesh Vandana — Backend Developer Portfolio",
      about: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#webpage`,
      url: siteUrl,
      name: pageTitle,
      mainEntity: { "@id": `${siteUrl}/#person` },
      isPartOf: { "@id": `${siteUrl}/#website` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
