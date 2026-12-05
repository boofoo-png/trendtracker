import styles from "./ContentCard.module.css";

export default function ContentCard({ type, content, trend, date }) {
    return (
        <article className={styles["content-card"]}>
            <div className={styles["content-card__header"]}>
                <h2 className={styles["content-card__type"]}>{type}</h2>

                <p className={styles["content-card__content"]}>{content}</p>
            </div>

            <div className={styles["content-card__body"]}>
                <div className={styles["content-card__info"]}>
                    <p className={styles["content-card__trend"]}>
                        Trend: {trend}
                    </p>

                    <p className={styles["content-card__date"]}>{date}</p>
                </div>

                <div className={styles["content-card__actions"]}>
                    <button
                        type='button'
                        className={styles["content-card__button"]}>
                        Copy
                    </button>

                    <button
                        type='button'
                        className={styles["content-card__button"]}>
                        Edit
                    </button>

                    <button
                        type='button'
                        className={styles["content-card__button"]}>
                        Adapt
                    </button>

                    <button
                        type='button'
                        className={styles["content-card__button"]}>
                        Schedule
                    </button>

                    <button
                        type='button'
                        className={styles["content-card__button"]}>
                        Delete
                    </button>
                </div>
            </div>
        </article>
    );
}
