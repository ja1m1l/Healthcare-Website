import "./globals.css"
import { Inter } from "next/font/google"
import { Providers } from "./providers"
import { AuthProvider } from "@/hooks/use-auth"
import Header from "../components/header"
import Footer from "../components/footer"
import Sidebar from "../components/sidebar"
import { NavProvider } from "@/components/nav-context"
import { SpeedInsights } from "@vercel/speed-insights/next"

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "Healthify",
  description: "Healthcare management system",
    generator: 'v0.app'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
    <head>
        <script src="https://accounts.google.com/gsi/client" async defer></script>
    </head>
      <body className={`${inter.className} min-h-screen flex flex-col smooth-colors bg-background`}>
        <Providers>
          <AuthProvider>
            <NavProvider>
              <Header />
              <div className="flex-1 flex">
                <aside className="hidden lg:block sticky top-14 self-start h-[calc(100vh-7rem)]">
                  <Sidebar />
                </aside>
                <main className="flex-1 min-w-0">
                  <div className="container mx-auto px-4 py-6">{children}</div>
                </main>
              </div>
              <Footer />
              <SpeedInsights />
            </NavProvider>
          </AuthProvider>
        </Providers>
      </body>
    </html>
  )
}
