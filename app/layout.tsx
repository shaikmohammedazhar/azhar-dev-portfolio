import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shaik Mohammed Azhar | Java Full Stack Developer",
  description:
    "Aspiring Java Full Stack Developer | ServiceNow CSA Certified | Building scalable applications with Spring Boot, React & MySQL. Open to Software Engineering opportunities.",
  keywords: [
    "Java Full Stack Developer",
    "Spring Boot Developer",
    "React Developer",
    "ServiceNow CSA",
    "Software Engineer",
    "Shaik Mohammed Azhar",
    "REST API Developer",
    "MySQL",
    "Backend Developer",
    "Full Stack Developer India",
  ],
  authors: [{ name: "Shaik Mohammed Azhar" }],
  openGraph: {
    title: "Shaik Mohammed Azhar | Java Full Stack Developer",
    description:
      "Building modern full-stack applications with Java, Spring Boot & React. ServiceNow CSA Certified. Open to SWE opportunities.",
    type: "website",
    locale: "en_IN",
    siteName: "Shaik Mohammed Azhar Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shaik Mohammed Azhar | Java Full Stack Developer",
    description:
      "Building modern full-stack applications with Java, Spring Boot & React.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Shaik Mohammed Azhar",
  jobTitle: "Java Full Stack Developer",
  email: "shaikmohammedazhar2003@gmail.com",
  url: "https://shaikmohammedazhar.dev",
  sameAs: [
    "https://linkedin.com/in/shaik-mohammed-azhar-4a1ba725b",
    "https://github.com/shaikmohammedazhar",
  ],
  knowsAbout: [
    "Java",
    "Spring Boot",
    "React",
    "REST APIs",
    "MySQL",
    "ServiceNow",
    "Full Stack Development",
  ],
  alumniOf: {
    "@type": "EducationalOrganization",
    name: "G Pullaiah College of Engineering and Technology",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className="noise"
        style={{ fontFamily: "'Sora', sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}
