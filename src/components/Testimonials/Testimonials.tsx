import styles from "./Testimonials.module.css";

const reviews = [
    {
        id: 1,
        text: "The 'Celestial Bliss' scent completely transformed my evening routine. It's not just a candle; it's an experience.",
        author: "Elena R.",
        initials: "ER",
        role: "Interior Designer",
    },
    {
        id: 2,
        text: "I've never found a candle that burns this cleanly. The soy wax is clearly premium quality. Highly recommend.",
        author: "Sarah M.",
        initials: "SM",
        role: "Verified Buyer",
    },
    {
        id: 3,
        text: "Beautiful packaging and an even better smell. It fills the room without being overpowering. Pure luxury.",
        author: "Jessica T.",
        initials: "JT",
        role: "Art Curator",
    },
];

export default function Testimonials({ dict }: { dict: any }) {
    return (
        <section className={styles.section}>
            <h2 className={styles.title}>{dict.testimonials.title}</h2>
            <div className={styles.scrollContainer}>
                {reviews.map((review) => (
                    <div key={review.id} className={styles.card}>
                        <p className={styles.quote}>&ldquo;{review.text}&rdquo;</p>
                        <div className={styles.author}>
                            <div className={styles.avatar}>{review.initials}</div>
                            <div className={styles.details}>
                                <span className={styles.name}>{review.author}</span>
                                <span className={styles.role}>{review.role}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
