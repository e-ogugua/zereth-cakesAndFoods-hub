import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { CurrencyProvider } from "@/lib/currency-context"
import { Toaster } from "sonner"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ScrollToTop } from "@/components/scroll-to-top"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: 'swap',
})
const siteDescription = "Zereth Cakes Hub is a bakery in Enugu for custom cakes, pastries, and orders you confirm with us before they are made."

export const metadata: Metadata = {
  metadataBase: new URL("https://zereth-cakes-hub.vercel.app"),
  title: {
    default: "Zereth Cakes Hub - Cake Marketplace and Custom Design Platform",
    template: "%s | Zereth Cakes Hub",
  },
  description: siteDescription,
  keywords: "custom cakes, cake marketplace, cake designer, local bakers, custom cake orders, bakery platform",
  openGraph: {
    title: "Zereth Cakes Hub",
    description: siteDescription,
    url: "https://zereth-cakes-hub.vercel.app",
    siteName: "Zereth Cakes Hub",
    locale: "en_NG",
    type: "website",
    images: [
      {
        url: "/optimized/elegant-wedding-cake-three-tier.webp",
        alt: "Three-tier wedding cake from Zereth Cakes Hub",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zereth Cakes Hub",
    description: siteDescription,
    images: ["/optimized/elegant-wedding-cake-three-tier.webp"],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="min-h-screen bg-background font-sans antialiased text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <CurrencyProvider>
            <div className="relative min-h-screen flex flex-col">
              <Navigation />
              <main className="flex-1 bg-gradient-to-br from-background via-red-50/30 to-green-50/20">
                {children}
              </main>
              <Footer />
              <Toaster
                position="top-center"
                toastOptions={{
                  style: {
                    background: 'hsl(0 0% 100%)',
                    border: '1px solid hsl(0 84% 60%)',
                    color: 'hsl(0 0% 3.9%)',
                  },
                }}
              />
              <ScrollToTop />
            </div>
          </CurrencyProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
