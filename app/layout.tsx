import './globals.css'
import Navbar from "@/components/layout/Navbar"
import { config } from '@fortawesome/fontawesome-svg-core'
import '@fortawesome/fontawesome-svg-core/styles.css'
import Footer from "@/components/layout/Footer"

config.autoAddCss = false

export const metadata = {
  title: 'Lapstart',
  description: 'Nowoczesny sklep z elektroniką',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pl">
     <body>
      <Navbar />
      {children}
      <Footer />
    </body>
    </html>
  )
}