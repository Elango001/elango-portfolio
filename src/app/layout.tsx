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

export const metadata: Metadata = {
  metadataBase: new URL("https://elango-portfolio.vercel.app"),
  title: "Elangovan S | AI & Backend Engineer",
  description:
    "Elangovan S – AI & Backend Engineer from Salem, Tamil Nadu. B.Tech AI & Data Science at Sona College of Technology. Builds FastAPI backends, LangGraph multi-agent systems and PyTorch models.",
  alternates: {
    canonical: "/",
  },
  authors: [{ name: "Elangovan S", url: "https://github.com/Elango001" }],
  openGraph: {
    title: "Elangovan S | AI & Backend Engineer",
    description:
      "Elangovan S – AI & Backend Engineer from Salem, Tamil Nadu. B.Tech AI & Data Science at Sona College of Technology. Builds FastAPI backends, LangGraph multi-agent systems and PyTorch models.",
    url: "https://elango-portfolio.vercel.app",
    siteName: "Elangovan S",
    locale: "en_US",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "Elangovan S | AI & Backend Engineer",
    description:
      "Elangovan S – AI & Backend Engineer from Salem, Tamil Nadu. B.Tech AI & Data Science at Sona College of Technology. Builds FastAPI backends, LangGraph multi-agent systems and PyTorch models.",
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
