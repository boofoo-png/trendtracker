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
            <section className={styles.section}>
                <div className={styles.card}>
                    <p className={styles.label}>Market Buzz</p>
                    <h3 className={styles.title}>Trends to act on</h3>

                    <div className={styles.item}>
                        <div className={styles.itemText}>
                            <p className={styles.name}>#digitalmarketing</p>
                            <p className={styles.platform}>
                                TikTok · momentum 78
                            </p>
                        </div>
                        <Badge>Act Now</Badge>
                    </div>
                    <div className={styles.item}>
                        <div className={styles.itemText}>
                            <p className={styles.name}>#socialmediatips</p>
                            <p className={styles.platform}>
                                Instagram · momentum 60
                            </p>
                        </div>
                        <Badge variant="caution">Use with care</Badge>
                    </div>
                    <div className={styles.item}>
                        <div className={styles.itemText}>
                            <p className={styles.name}>#contentcreator</p>
                            <p className={styles.platform}>
                                Facebook · momentum 59
                            </p>
                        </div>
                        <Badge variant="caution">Use with care</Badge>
                    </div>
                    <div className={styles.item}>
                        <div className={styles.itemText}>
                            <p className={styles.name}>#marketingfails</p>
                            <p className={styles.platform}>
                                Facebook · momentum 47
                            </p>
                        </div>
                        <Badge variant="warning">Falling</Badge>
                    </div>
                    <div className={styles.item}>
                        <div className={styles.itemText}>
                            <p className={styles.name}>#marketingfordummies</p>
                            <p className={styles.platform}>
                                Facebook · momentum 42
                            </p>
                        </div>
                        <Badge variant="disable">Skip</Badge>
                    </div>
                </div>
            </section>
        </main>
    );
}
