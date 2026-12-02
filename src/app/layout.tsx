import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import TopNav from "@/components/TopNav"
import SiteEditBar from "@/components/SiteEditBar"
import ScreenshotCapture from "@/components/ScreenshotCapture"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "APU Terminal",
  description: "Coaching terminal for APU — real-time positions, takes, and discussion",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <ScreenshotCapture />
        <TopNav />
        <SiteEditBar />
        {children}
      </body>
    </html>
  )
}