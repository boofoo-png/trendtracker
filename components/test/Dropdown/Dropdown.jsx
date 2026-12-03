"use client";
// Dropdown: a button that opens a list of options.
//
// Usage:
//   <Dropdown
//     label="Platform"
//     options={["Instagram", "TikTok", "LinkedIn"]}
//     onSelect={(value) => console.log(value)}
//   />

import { useState } from "react";
import styles from "./Dropdown.module.css";

export default function Dropdown({ label, options = [], onSelect }) {
    const [open, setOpen] = useState(false);
    const [selected, setSelected] = useState(null);

    function choose(option) {
        setOpen(false);
        // TODO: save the choice, close the menu, call onSelect
    }

    return (
        <div className={styles.dropdown}>
            <button
                type='button'
                className={styles.dropdown__button}
                onClick={() => setOpen(!open)}

                // TODO: toggle `open` on click
            >
                {selected ?? label}
            </button>

            {/* TODO: only render the menu when `open` is true */}
            {open && (
                <ul className={styles.dropdown__menu}>
                    {options.map((option) => (
                        <li key={option}>
                            <button
                                type='button'
                                className={styles.dropdown__option}
                                onClick={() => choose(option)}>
                                {option}
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
