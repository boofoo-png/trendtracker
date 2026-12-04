import Toggle from "@/components/test/Toggle/Toggle";
import styles from "./template.module.css";

export default function TemplatePage() {
    const preferences = [
        {
            title: "Competitor activity",
            description:
                "When a competitor you track posts more often than you.",
            checked: true,
        },
        {
            title: "Trends to act on",
            description: "When your latest trend search finds a strong trend.",
            checked: true,
        },
        {
            title: "Report reminders",
            description: "When your Instagram report is ready to look at.",
            checked: false,
        },
        {
            title: "Content calendar reminders",
            description: "When a planned post is coming up in your calendar.",
            checked: true,
        },
    ];

    return (
        <main className={styles["c-template"]}>
            <h1>Profile and settings</h1>

            <section className={styles["c-template__panel"]}>
                <h2>Alert preferences</h2>
                <p>Choose what reaches you.</p>

                {preferences.map((preference) => (
                    <div
                        className={styles["c-template__row"]}
                        key={preference.title}>
                        <div>
                            <h3>{preference.title}</h3>
                            <p>{preference.description}</p>
                        </div>

                        <Toggle
                            label={preference.title}
                            defaultChecked={preference.checked}
                        />
                    </div>
                ))}
            </section>
        </main>
    );
}
