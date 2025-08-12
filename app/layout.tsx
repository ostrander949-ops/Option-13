
import '../styles/globals.css'

export const metadata = {
  title: 'Discovery Science — Hospice & Home Health Sales Training',
  description: 'We build repeatable referral engines for hospice & home health. IGNITE assessments, group training, and strategic consulting.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site">
          <div className="container nav">
            <div className="brand">
              <span>Discovery Science</span>
            </div>
            <nav>
              <a href="#why">Why</a>
              <a href="#offerings">Offerings</a>
              <a href="#about">About</a>
              <a href="/contact">Contact</a>
            </nav>
          </div>
        </header>
        {children}
        <footer>
          <div className="container">
            © {new Date().getFullYear()} Discovery Science — All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  )
}
