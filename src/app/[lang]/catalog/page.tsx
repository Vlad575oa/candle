import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import ProductGrid from "@/components/ProductGrid/ProductGrid";
import styles from "./catalog.module.css";
import Image from "next/image";
import { getDictionary } from "@/dictionaries";

export async function generateStaticParams() {
    return [{ lang: "en" }, { lang: "ru" }];
}

export default async function CatalogPage({ params }: { params: Promise<{ lang: string }> }) {
    const { lang } = await params;
    const locale = lang as "en" | "ru";
    const dict = await getDictionary(lang);

    return (
        <main>
            <Header dict={dict} lang={locale} />
            <div className={styles.hero}>
                <div className={styles.overlay} />
                <Image
                    src="/images/mystic.png"
                    alt="Mystic candle collection"
                    fill
                    style={{ objectFit: "cover" }}
                    priority
                />
                <div className={styles.heroContent}>
                    <h1 className={styles.title}>{dict.catalog.heroTitle}</h1>
                    <p className={styles.subtitle}>{dict.catalog.heroSubtitle}</p>
                </div>
            </div>
            <ProductGrid dict={dict} />
            <Footer dict={dict} lang={locale} />
        </main>
    );
}
