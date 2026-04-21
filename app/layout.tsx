import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Mrunali Desai | Java FullStack Developer",
  description: "Portfolio of Mrunali Desai, a Java FullStack Developer specializing in building high-performance web applications with modern technologies. Top developer in Jamner, Jalgaon, and Maharashtra.",
  generator: "Next.js",
  keywords: [
    "Mrunali Desai",
    "MERN Stack Developer",
    "Full Stack Developer",
    "React Developer",
    "Node.js Developer",
    "MongoDB Developer",
    "Express.js Developer",
    "JavaScript Developer",
    "TypeScript Developer",
    "Web Developer Portfolio",
    "Frontend Developer",
    "Backend Developer",
    "Portfolio Website",
    "Web Application Developer",
    "Next.js Developer",
    // Local SEO Keywords
    "Best Developer in Jamner",
    "Top Web Developer in Jalgaon",
    "Best MERN Developer in Maharashtra",
    "Freelance Developer in Jamner",
    "Hire Developer in Jalgaon",
    "Web Developer near me",
    "Software Engineer in Maharashtra",
    "Professional Web Developer in India",
  ],
  authors: [{ name: "Mrunali Desai" }],
  creator: "Mrunali Desai",
  applicationName: "Mrunali Desai Portfolio",
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
  themeColor: "#4f46e5",
  icons: [
    { rel: "icon", url: "/favicon.ico" },
    { rel: "apple-touch-icon", url: "/apple-touch-icon.png" },
    { rel: "icon", url: "/portfolio.png" },
  ],
  openGraph: {
    title: "Mrunali Desai | Java Full Stack Developer",
    description: "Portfolio of Mrunali Desai, a MERN Stack Developer specializing in building high-performance web applications.",
    url: "https://sachin-rathod.vercel.app/",
    siteName: "Sachin Rathod Portfolio",
    images: [
      {
        url: "/portfolio.png",
        width: 1200,
        height: 630,
        alt: "Sachin Rathod Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mrunali Desai | Full Stack Developer",
    description: "Portfolio of Sachin Rathod, a MERN Stack Developer specializing in building high-performance web applications.",
    images: ["/portfolio.png"],
    creator: "@yourtwitterhandle",
  },
  alternates: {
    canonical: "https://sachin-rathod.vercel.app/",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}