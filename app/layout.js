import "./globals.css";
import Link from "next/link";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <div className="app-shell">
          <header className="topbar">
            <div className="topbar__inner">
              <Link href="/" className="brand">
                <span className="brand__mark">S</span>
                <span className="brand__text">
                  <span className="brand__title">Student Studio</span>
                  <span className="brand__subtitle">Manage records with less friction</span>
                </span>
              </Link>

              <nav className="nav-links">
                <Link href="/" className="nav-link">
                  Home
                </Link>
                <Link href="/students" className="nav-link">
                  Students
                </Link>
                <Link href="/students/create" className="nav-link nav-link--primary">
                  Add Student
                </Link>
              </nav>
            </div>
          </header>

          <main>{children}</main>
        </div>
      </body>
    </html>
  );
}
