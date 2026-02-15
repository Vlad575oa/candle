import Image from "next/image";
import styles from "./FeaturedProduct.module.css";

export default function FeaturedProduct({ dict }: { dict: any }) {
    return (
        <section id="featured" className={styles.section}>
            <div className={styles.container}>
                <div className={styles.imageWrapper}>
                    <Image
                        src="/images/featured.png"
                        alt="Midnight Serenity Candle"
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        style={{ objectFit: "cover" }}
                    />
                </div>
                <div className={styles.details}>
                    <span className={styles.subtitle}>{dict.featured.sectionTitle}</span>
                    <h2 className={styles.title}>{dict.featured.title}</h2>
                    <p className={styles.description}>
                        {dict.featured.desc}
                    </p>
                    <span className={styles.price}>{dict.featured.price}</span>
                    <button className={styles.addToCart}>{dict.featured.cta}</button>
                </div>
            </div>
        </section>
    );
}
