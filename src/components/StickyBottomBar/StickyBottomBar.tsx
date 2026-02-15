"use client";

import { useState, useEffect } from 'react';
import styles from "./StickyBottomBar.module.css";

export default function StickyBottomBar({ dict }: { dict: any }) {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Show after scrolling past hero (approx 800px)
            const show = window.scrollY > 800;
            setIsVisible(show);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    if (!isVisible) return null;

    return (
        <div className={styles.bar}>
            <div className={styles.details}>
                <span className={styles.label}>{dict.featured.title}</span>
                <span className={styles.price}>{dict.featured.price}</span>
            </div>
            <button className={styles.button}>{dict.featured.cta}</button>
        </div>
    );
}
