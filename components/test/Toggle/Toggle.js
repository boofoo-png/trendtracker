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
            type='button'
            role='switch'
            aria-label={label}
            aria-checked={checked}
            className={`${styles["c-toggle"]} ${checked ? styles["c-toggle--on"] : ""}`}
            onClick={handleClick}>
            <span className={styles["c-toggle__knob"]}></span>
            <span>{checked ? "On" : "Off"}</span>
        </button>
    );
}
