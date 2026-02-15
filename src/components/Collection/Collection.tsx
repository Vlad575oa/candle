import Image from "next/image";
import Link from "next/link";
import styles from "./Collection.module.css";

export default function Collection({ dict }: { dict: any }) {
    const categories = [
        {
            id: "aromatherapy",
            name: dict.collection.aromatherapy,
            image: "/images/aromatherapy.png",
        },
        {
            id: "celestial",
            name: dict.collection.celestial,
            image: "/images/celestial.png",
        },
        {
            id: "mystic",
            name: dict.collection.mystic,
            image: "/images/mystic.png",
        },
    ];

    return (
        <section className={styles.section} id="collection">
            <h2 className={styles.title}>{dict.collection.sectionTitle}</h2>
            <div className={styles.grid}>
                {categories.map((category) => (
                    <Link
                        href={`#${category.id}`}
                        key={category.id}
                        className={styles.card}
                        aria-label={`View ${category.name} collection`}
                    >
                        <div className={styles.imageWrapper}>
                            <Image
                                src={category.image}
                                alt=""
                                fill
                                sizes="(max-width: 768px) 95vw, 33vw"
                                className={styles.image}
                            />
                        </div>
                        <div className={styles.content}>
                            <h3 className={styles.cardTitle}>{category.name}</h3>
                            <svg
                                className={styles.arrow}
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                aria-hidden="true"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={1.5}
                                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                                />
                            </svg>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}
