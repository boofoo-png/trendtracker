import Dropdown from "@/components/test/Dropdown/Dropdown";
import styles from "./template.module.css";
import Carousel from "@/components/test/ContentCard/Contentcard";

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
            <ContentCard
                type='Post'
                content='This is a sample post content.'
                trend='Trending'
                date='2023-10-01'
            />
            <ContentCard
        </main>
    );
}
