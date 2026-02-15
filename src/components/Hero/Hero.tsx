import Image from "next/image";
import styles from "./Hero.module.css";

export default function Hero({ dict }: { dict: any }) {
    return (
        <div className={styles.container}>
            <div className={styles.imageWrapper}>
                <section className={styles.hero}>
                    <div className={styles.imageContainer}>
                        <Image
                            src="/images/hero-cozy.png"
                            alt="Luxury candle in a cozy home setting"
                            fill
                            priority
                            className={styles.image}
                            sizes="100vw"
                        />
                        <div className={styles.overlay} />
                    </div>

                    <div className={styles.content}>
                        <h1 className={styles.title}>{dict.hero.title}</h1>
                        <p className={styles.subtitle}>{dict.hero.subtitle}</p>
                        <button className={styles.cta}>{dict.hero.cta}</button>
                    </div>

                    <div className={styles.glow} />
                </section>
            </div>
        </div>
    );
}
