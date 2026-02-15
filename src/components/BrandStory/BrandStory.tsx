import styles from "./BrandStory.module.css";

export default function BrandStory({ dict }: { dict: any }) {
    return (
        <section id="brand-story" className={styles.section}>
            <div className={styles.container}>
                <h2 className={styles.title}>{dict.brandStory.title}</h2>
                <div className={styles.content}>
                    <p className={styles.text}>
                        {dict.brandStory.p1}
                    </p>
                    <p className={styles.text}>
                        {dict.brandStory.p2}
                    </p>
                </div>
            </div>
        </section>
    );
}
