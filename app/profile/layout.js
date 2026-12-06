// StAuth10222: I Andrew Rerecich, 000845049 certify that this material is my original work. No other person's work has been used without due acknowledgement. I have not made my work available to anyone else.

'use client'

import styles from "@/app/navbar.module.css";
import profiles from "./profile.module.css";
import { usePathname } from 'next/navigation';
import Link from 'next/link';

export default function NavLinks({ children }) {
    const pathname = usePathname();

    return (
        <div id={profiles.page}>
            <nav id={profiles.subnavbar}>
                <ul>
                    <li>
                        <Link
                            className={pathname === '/profile' ? styles.active : ''}
                            href="/profile">
                            Profile
                        </Link>
                    </li>
                    <li>
                        <Link
                            className={pathname === '/profile/settings' ? styles.active : ''}
                            href="/profile/settings">
                            Settings
                        </Link>
                    </li>
                    <li>
                        <Link
                            className={pathname === '/profile/posts' ? styles.active : ''}
                            href="/profile/posts">
                            Posts
                        </Link>
                    </li>
                </ul>
            </nav>
            <main id={profiles.main}>
                {children}
            </main>
        </div>
    )
}