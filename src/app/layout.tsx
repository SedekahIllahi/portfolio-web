import type { Metadata } from "next";
import { Inter, Geist } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://github.com/sedekahillahi"),
  title: {
    default: "Ganendra Wibowo — Software Engineer",
    template: "%s | Ganendra Wibowo",
  },
  description:
    "Personal portfolio of Ganendra Wibowo — a software engineer specializing in full-stack web development and machine learning.",
  keywords: ["software engineer", "full-stack developer", "portfolio", "Next.js", "TypeScript", "React", "Laravel", "Python"],
  authors: [{ name: "Ganendra Wibowo" }],
  creator: "Ganendra Wibowo",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://github.com/sedekahillahi",
    title: "Ganendra Wibowo — Software Engineer",
    description:
      "Personal portfolio of Ganendra Wibowo — a software engineer specializing in full-stack web development and machine learning.",
    siteName: "Ganendra Wibowo Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ganendra Wibowo — Software Engineer",
    description:
      "Personal portfolio of Ganendra Wibowo — a software engineer specializing in full-stack web development and machine learning.",
    creator: "@sedekahillahi",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${geist.variable}`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
