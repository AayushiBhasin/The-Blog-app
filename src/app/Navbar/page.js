
"use client";
import { useState } from "react";
import Link from "next/link";
import styles from "./page.module.css";

const navItems = [
  { name: "Home", path: "/" },
  { name: "Blogs", path: "/blogs" },
  { name: "About", path: "/About" },
  { name: "Contact", path: "/Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          The<span>Blog</span>
        </Link>

        <div className={styles.desktopNav}>
          {navItems.map((item) => (
            <Link key={item.name} href={item.path} className={styles.navLink}>
              {item.name}
            </Link>
          ))}
        </div>

        <button className={styles.menuBtn} onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {isOpen && (
        <div className={styles.mobileNav}>
          {navItems.map((item) => (
            <Link key={item.name} href={item.path} className={styles.mobileLink} onClick={() => setIsOpen(false)}>
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
