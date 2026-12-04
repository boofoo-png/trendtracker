import Badge from "./Badge";
import styles from "./Card.module.css";

export default function Card({ label, title, items = [] }) {
    return (
        <div className={styles.card}>
            {label && <p className={styles.label}>{label}</p>}
            {title && <h3 className={styles.title}>{title}</h3>}

            {items.map((item) => (
                <div className={styles.item} key={item.name}>
                    <div className={styles.itemText}>
                        <p className={styles.name}>{item.name}</p>
                        <p className={styles.platform}>{item.platform}</p>
                    </div>
                    <Badge variant={item.variant}>{item.badge}</Badge>
                </div>
            ))}
        </div>
    );
}
