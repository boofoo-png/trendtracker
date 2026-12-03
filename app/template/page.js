// /template: a playground page where you put your reusable components
// together. Open http://localhost:3000/template while `npm run dev` runs.
//
// This page has no "use client", so it is a Server Component. That's fine:
// it can still render Client Components (Tabs, Toggle, ...). It just can't
// use useState or pass functions like onClick/onSelect itself.
// If you need that, make a small client wrapper component.

import Tabs from "@/components/test/Tabs/Tabs";
import Toggle from "@/components/test/Toggle/Toggle";
import Dropdown from "@/components/test/Dropdown/Dropdown";
import Carousel from "@/components/test/Carousel/Carousel";
import IconButton from "@/components/test/IconButton/IconButton";
import Badge from "@/components/test/Badge/Badge";
import styles from "./template.module.css";

export default function TemplatePage() {
    return (
        <main className={styles.page}>
            <header className={styles.header}>
                <Dropdown
                    label='🔔'
                    options={[
                        "Notification 1",
                        "Notification 2",
                        "Notification 3",
                    ]}
                />
                <Dropdown
                    label='Sixth Sense'
                    options={["Profile", "Settngs", "Log Out"]}
                />
            </header>
        </main>
    );
}
