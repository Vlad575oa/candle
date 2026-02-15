import Link from "next/link";
import Image from "next/image";
import styles from "./Footer.module.css";

export default function Footer({ dict, lang }: { dict: any; lang: string }) {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.grid}>
                    {/* Brand Column */}
                    <div className={styles.brandCol}>
                        <Link href={`/${lang}`} className={styles.logo}>
                            Lumina.
                        </Link>
                        <p className={styles.tagline}>{dict.footer.tagline}</p>
                        <div className={styles.socials}>
                            <span className={styles.socialIcon}>📷</span>
                            <span className={styles.socialIcon}>📍</span>
                            <span className={styles.socialIcon}>fb</span>
                        </div>
                    </div>

                    {/* Shop Column */}
                    <div className={styles.navCol}>
                        <h3 className={styles.colTitle}>{dict.footer.shop}</h3>
                        <div className={styles.linkList}>
                            <Link href={`/${lang}/catalog`} className={styles.link}>{dict.footer.shopItems.all}</Link>
                            <Link href={`/${lang}/catalog`} className={styles.link}>{dict.footer.shopItems.new}</Link>
                            <Link href={`/${lang}/catalog`} className={styles.link}>{dict.footer.shopItems.gifts}</Link>
                            <Link href={`/${lang}/catalog`} className={styles.link}>{dict.footer.shopItems.acc}</Link>
                        </div>
                    </div>

                    {/* Support Column */}
                    <div className={styles.navCol}>
                        <h3 className={styles.colTitle}>{dict.footer.support}</h3>
                        <div className={styles.linkList}>
                            <Link href={`/${lang}/contact`} className={styles.link}>{dict.footer.supportItems.contact}</Link>
                            <Link href={`/${lang}/shipping`} className={styles.link}>{dict.footer.supportItems.shipping}</Link>
                            <Link href={`/${lang}/faq`} className={styles.link}>{dict.footer.supportItems.faq}</Link>
                            <Link href={`/${lang}/care`} className={styles.link}>{dict.footer.supportItems.care}</Link>
                        </div>
                    </div>

                    {/* Visit Us Column */}
                    <div className={styles.navCol}>
                        <h3 className={styles.colTitle}>{dict.footer.visit}</h3>
                        <div className={styles.address}>
                            <p>{dict.footer.address.line1}</p>
                            <p>{dict.footer.address.line2}</p>
                            <Link href={`mailto:${dict.footer.address.email}`} className={styles.email}>
                                {dict.footer.address.email}
                            </Link>
                        </div>
                    </div>
                </div>

                <div className={styles.bottom}>
                    <p className={styles.copyright}>{dict.footer.copyright}</p>
                    <div className={styles.legal}>
                        <Link href={`/${lang}/privacy`} className={styles.legalLink}>{dict.footer.privacy}</Link>
                        <Link href={`/${lang}/terms`} className={styles.legalLink}>{dict.footer.terms}</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
