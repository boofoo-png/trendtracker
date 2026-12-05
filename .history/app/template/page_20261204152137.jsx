import Dropdown from "@/components/test/Dropdown/Dropdown";
import styles from "./template.module.css";
import ContentCard from "@/components/test/ContentCard/Contentcard";

// Creates the page template
export default function TemplatePage() {
    return (
        //main container for the page
        <main className={styles.page}>
            {/* Header that holds both dropdowns */}
            <header className={styles.header}>
                {/*First dropdown used for notifs, label and options are passed to dropdown.js */}
                <Dropdown
                    label='🔔'
                    options={[
                        "Weekly report is now ready to read",
                        "@predis.ai just posted, see their post on IG",
                        "Time to update your notification settings",
                    ]}
                />
                {/*Reuses the same dropdown for account settings*/}
                {/*Same component but with diff props*/}
                <Dropdown
                    label='Sixth Sense'
                    options={["Profile", "Settings", "Log Out"]}
                />
            </header>
            <h1>Sixth Sense</h1>
            <div className={styles["page__cards"]}>
                <ContentCard
                    type='Blog'
                    content='Here is where the blog summary goes'
                    trend='Black Friday'
                    date='2026-11-01'
                />
                {/*Using the same component for different content types on "My content page", different color and settings*/}
                <ContentCard
                    type='Campaign'
                    content='Here is where the campaign summary goes'
                    trend='BOGO'
                    date='2026-12-01'
                />
            </div>
        </main>
    );
}
