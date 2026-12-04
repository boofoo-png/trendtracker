import styles from "./Contentcard.module.css";

// Using destructuring to get the props from page.jsx
export default function ContentCard({ type, content, trend, date }) {
    return (
        // in order to put the html inside the Jsx
        <div className={styles["content-card"]}>
            <div
                className={
                    styles["content-card__header"] +
                    " " +
                    (type === "Campaign" ?
                        styles["content-card__header--campaign"]
                    :   "")
                }>
                {/* If the condition is true, the --campaign class will be applied, if : then normal class*/}
                {/* The " " allows for multiple classes to be applied without merging */}
                <h2 className={styles["content-card__type"]}>{type}</h2>
                {/* type prop used*/}

                <p className={styles["content-card__content"]}>{content}</p>
                {/* content prop used*/}
            </div>
            <div className={styles["content-card__body"]}>
                <div className={styles["content-card__info"]}>
                    <p className={styles["content-card__trend"]}>
                        Trend: {trend}
                    </p>
                    {/* trend prop used*/}

                    <p className={styles["content-card__date"]}>{date}</p>
                    {/* date prop used*/}
                </div>

                <div className={styles["content-card__actions"]}>
                    <button
                        type='button'
                        className={styles["content-card__button"]}>
                        Edit
                    </button>
                </div>
            </div>
        </div>
    );
}
