import type { Metadata } from "next";
import { spaceGrotesk, inter } from "@/lib/fonts";
import { portfolioData } from "@/data/portfolio";
import "./globals.css";

const { personal } = portfolioData;

export const metadata: Metadata = {
  title: `${personal.name} | ${personal.title}`,
  description:
    "Personal portfolio of a final-year B.Tech Computer Science & Engineering student at BBD University, Lucknow, seeking a Full Stack Developer internship.",
  keywords: [
    "Full Stack Developer Intern",
    "B.Tech CSE",
    "BBD University",
    "Lucknow",
    "React",
    "Node.js",
    "Web Developer Portfolio",
  ],
  authors: [{ name: personal.name }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: `${personal.name} | ${personal.title}`,
    description: personal.pitch,
    siteName: `${personal.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${personal.name} | ${personal.title}`,
    description: personal.pitch,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeInitScript = `
  (function() {
    try {
      var saved = localStorage.getItem('portfolio-theme');
      if (saved === 'light') {
        document.documentElement.classList.remove('dark');
      } else {
        document.documentElement.classList.add('dark');
      }
    } catch (e) {
      document.documentElement.classList.add('dark');
    }
  })();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="bg-bg-primary text-text-primary font-body antialiased selection:bg-accent-primary/30 selection:text-text-primary">
        {children}
      </body>
    </html>
  );
}
