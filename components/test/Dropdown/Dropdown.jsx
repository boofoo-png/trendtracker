"use client"; //dropdown uses clicking and useState, it needs this, without = error

import { useState } from "react"; //dropdown needs to remember if its open or closed
import styles from "./Dropdown.module.css"; //css

export default function Dropdown({ label, options }) {
    const [open, setOpen] = useState(false);
    //i set useState(true) and it all opened

    //closes the menu when you click an option - i set this to true and when i clicked, it doesnt go away
    function choose() {
        setOpen(false);
    }

    return (
        <div className={styles.dropdown}>
            {/*button that opens/closes the dropdown */}
            <button
                type='button'
                className={styles.dropdown__button}
                //clicking the button changes open to its opposite
                //false becomes true, true becomes false
                onClick={() => setOpen(!open)}>
                {/*shows the label we passed from page.js */}
                {label}
            </button>

            {open && (
                //creates a list for the dropdown options
                <ul className={styles.dropdown__menu}>
                    {options.map((option) => (
                        //map goes thru every item
                        <li key={option}>
                            <button
                                type='button'
                                className={styles.dropdown__option}
                                //runs the choose function when clicked
                                onClick={choose}>
                                {/* Shows the text of each option */}
                                {option}
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
