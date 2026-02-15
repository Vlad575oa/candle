"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import styles from "./Header.module.css";

type HeaderProps = {
    dict: any;
    lang: "en" | "ru";
};

export default function Header({ dict, lang }: HeaderProps) {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const toggleLanguage = () => {
        // Determine new path based on current path
        // Since this is a client component, we can use window.location or just hard link to alternative
        // Basic implementation: switch root locale
        const currentPath = window.location.pathname;
        const newLang = lang === "en" ? "ru" : "en";
        const newPath = currentPath.replace(`/${lang}`, `/${newLang}`);
        window.location.href = newPath;
    };

    return (
        <header className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}>
            <div className={styles.container}>
                <Link href={`/${lang}`} className={styles.logo}>
                    Lumina
                </Link>

                <div className={styles.right}>
                    <nav className={styles.nav}>
                        <Link href={`/${lang}/catalog`} className={styles.navLink}>{dict.header.catalog}</Link>
                        <Link href={`/${lang}#brand-story`} className={styles.navLink}>{dict.header.story}</Link>
                        <Link href={`/${lang}#featured`} className={styles.navLink}>{dict.header.rituals}</Link>
                    </nav>

                    <div className={styles.actions}>
                        <button className={styles.iconButton} aria-label={dict.header.tooltip}>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={styles.icon}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                            </svg>
                        </button>
                        <button className={styles.iconButton} aria-label="Cart">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={styles.icon}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                            </svg>
                        </button>
                        <button onClick={toggleLanguage} className={styles.langButton} aria-label="Switch Language">
                            {lang === "en" ? "🇷🇺" : "🇺🇸"}
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}
