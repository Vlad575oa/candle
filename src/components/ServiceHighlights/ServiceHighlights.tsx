import styles from "./ServiceHighlights.module.css";

export default function ServiceHighlights({ dict }: { dict: any }) {
    const services = [
        {
            title: dict.service.delivery.title,
            text: dict.service.delivery.text,
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 3.03v.568c0 .334.148.65.405.864l1.068.89c.442.369.535 1.01.216 1.49l-.51.766a2.25 2.25 0 0 1-1.161.886l-.143.048a1.107 1.107 0 0 0-.57 1.664c.369.555.169 1.29-.413 1.62-.27.26-.356.57-.425.864l-.071.3c-.156.656-.667.925-1.29.58-.291-.162-.647-.07-.84.22-.505.753-1.464 1.15-2.26.785-.562-.257-.024-1.09-.598-1.742-.324-.37-.87-.47-1.32-.23-.45.24-.96.08-1.2-.33-.12-.22-.38-.28-.56-.12-.89.84-2.1.25-2.22-1-.06-.59-.51-1.07-1.12-1.14-.99-.1-1.1-1.38-.17-1.72.33-.12.51-.48.42-.82-.16-.6-.72-.94-1.28-.75-.85.29-1.57-.65-1.13-1.37.24-.39.23-.88-.04-1.25-.49-.66-.07-1.59.7-1.87.35-.13.79-.06 1.08.18.55.45 1.35.32 1.76-.28l.22-.33c.25-.37.7-.56 1.14-.49.92.15 1.65-.63 1.34-1.5-.16-.44.02-.93.43-1.19.06-.03.11-.06.17-.08l.38-.11c.73-.2 1.48.37 1.48 1.13V3.03Z" />
                </svg>
            ),
        },
        {
            title: dict.service.packaging.title,
            text: dict.service.packaging.text,
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m20.25 7.5-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5m8.25 3v6.75m0 0-3-3m3 3 3-3M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z" />
                </svg>
            ),
        },
        {
            title: dict.service.support.title,
            text: dict.service.support.text,
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" />
                </svg>
            ),
        },
    ];

    return (
        <section className={styles.section}>
            <div className={styles.container}>
                {services.map((service, index) => (
                    <div key={index} className={styles.card}>
                        <div className={styles.icon}>{service.icon}</div>
                        <h3 className={styles.title}>{service.title}</h3>
                        <p className={styles.text}>{service.text}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
