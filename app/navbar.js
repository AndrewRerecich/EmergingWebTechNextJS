// StAuth10222: I Andrew Rerecich, 000845049 certify that this material is my original work. No other person's work has been used without due acknowledgement. I have not made my work available to anyone else.

'use client'

import styles from "./navbar.module.css";
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import "./navbar.css";

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <nav>
      <ul>
        <li>
          <Link
            className={pathname === '/' ? styles.active : ''} href="/">
            Home
          </Link>
        </li>
        <li>
          <Link
            className={pathname === '/feed' ? styles.active : ''}
            href="/feed">
            Feed
          </Link>
        </li>
        <li>
          <Link
            className={pathname.includes('/profile') ? styles.active : ''}
            href="/profile">
            Profile
          </Link>
        </li>
        <li>
          <Link
            className={pathname === '/about' ? styles.active : ''}
            href="/about">
            About
          </Link>
        </li>
        <li>
          <Link
            className={pathname === '/contact' ? styles.active : ''}
            href="/contact">
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  )
}