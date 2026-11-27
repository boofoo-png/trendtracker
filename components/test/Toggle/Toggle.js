"use client";

import { useState } from "react";
import styles from "./Toggle.module.css";

export default function Toggle({ label, defaultChecked = false, onChange }) {
    const [checked, setChecked] = useState(defaultChecked);

    function handleClick() {
        setChecked(!checked);
        onChange?.(!checked);
    }

    return (
        <button
            type="button"
            role="switch"
            aria-checked={checked}
            className={`${styles.toggle} ${checked ? styles.on : ""}`}
            onClick={handleClick}
        >
            <span className={styles.track}>
                <span className={styles.knob} />
            </span>
            <span className={styles.label}>{label}</span>
        </button>
    );
}