import styles from "./Carousel.module.css";

export default function Carousel({ type, content, trend, date }) {
    return (
        <article className={styles.carousel}>
            <div className={styles.carousel__header}>
                <h2 className={styles.carousel__type}>{type}</h2>

                <p className={styles.carousel__content}>{content}</p>
            </div>

            <div className={styles.carousel__body}>
                <div className={styles.carousel__info}>
                    <p className={styles.carousel__trend}>Trend: {trend}</p>

                    <p className={styles.carousel__date}>{date}</p>
                </div>

                <div className={styles.carousel__actions}>
                    <button type='button'>Copy</button>
                    <button type='button'>Edit</button>
                    <button type='button'>Adapt</button>
                    <button type='button'>Schedule</button>
                    <button type='button'>Delete</button>
                </div>
            </div>
        </article>
    );
}
