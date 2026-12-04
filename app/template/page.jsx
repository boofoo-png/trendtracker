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
import Card from "/components/test/Badge/Card";
import styles from "./template.module.css";

const trends = [
    {
        name: "#digitalmarketing",
        platform: "TikTok · momentum 78",
        badge: "Act Now",
    },
    {
        name: "#socialmediatips",
        platform: "Instagram · momentum 60",
        badge: "Use with care",
        variant: "caution",
    },
    {
        name: "#contentcreator",
        platform: "Facebook · momentum 59",
        badge: "Use with care",
        variant: "caution",
    },
    {
        name: "#marketingfails",
        platform: "Facebook · momentum 47",
        badge: "Falling",
        variant: "warning",
    },
    {
        name: "#marketingfordummies",
        platform: "Facebook · momentum 42",
        badge: "Skip",
        variant: "disable",
    },
];

export default function TemplatePage() {
    return (
        <main className={styles.page}>
            <section className={styles.section}>
                <Card
                    label="Market Buzz"
                    title="Trends to act on"
                    items={trends}
                />
            </section>
        </main>
    );
}
