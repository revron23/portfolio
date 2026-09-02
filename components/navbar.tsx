import Link from "next/link";

import { profile } from "@/lib/portfolio-data";

const navItems = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Primary navigation">
        <Link href="/" className="brand" aria-label="Raghav Sharma home">
          <span>RS</span>
          <strong>Raghav Sharma</strong>
        </Link>
        <div className="nav-links">
          {navItems.map((item) => (
            <Link key={item.href} href={`/${item.href}`}>
              {item.label}
            </Link>
          ))}
        </div>
        <Link href={profile.resume} className="nav-resume" target="_blank">
          Resume
        </Link>
      </nav>
    </header>
  );
}
