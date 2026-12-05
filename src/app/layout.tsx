import type { Metadata } from "next";
import { DM_Sans, DM_Mono } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700", "800", "900"],
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const SITE_DESCRIPTION =
  "Elangovan S – AI & Backend Engineer, B.Tech AI & DS at Sona College of Technology, Salem. Builds FastAPI, LangGraph and PyTorch systems.";

export const metadata: Metadata = {
  metadataBase: new URL("https://elango-portfolio.vercel.app"),
  title: "Elangovan S | AI & Backend Engineer",
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  authors: [{ name: "Elangovan S", url: "https://elango-portfolio.vercel.app" }],
  openGraph: {
    title: "Elangovan S | AI & Backend Engineer",
    description: SITE_DESCRIPTION,
    url: "https://elango-portfolio.vercel.app",
    siteName: "Elangovan S",
    locale: "en_US",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "Elangovan S | AI & Backend Engineer",
    description: SITE_DESCRIPTION,
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  verification: {
        google: "5QokhEs1vI5V92NM7B1fAL4o8L7g2-zjjALaBOcpEGk",
      },

};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${dmSans.variable} ${dmMono.variable} h-full antialiased dark`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('nk_portfolio_theme_v1');
                  if (theme === 'light') {
                    document.documentElement.classList.remove('dark');
                  } else {
                    document.documentElement.classList.add('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col antialiased transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}
