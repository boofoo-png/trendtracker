"use client"; //dropdown uses clicking and useState, it needs this, without = error

import { useState } from "react"; //dropdown needs to remember if its open or closed
import styles from "./Dropdown.module.css"; //css

//label and options are props passed from page.js
//if page.js doesn't send options, use empty list []
export default function Dropdown({ label, options = [] }) {
    //useState is false so menu is hidden
    //open - tells us whether the dropdown is open/closed
    //setOpen - allows us to change the value of open
    //false: dropdown starts off closed cause its false
    const [open, setOpen] = useState(false);

    //closes the menu when you click an option
    function choose() {
        //since its false, it closes the dropdown menu
        setOpen(false);
    }

    //shows everything below
    return (
        //container holds the entire dropdown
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

            {/*if open is true, show the menu
            if open is false, dont show menu */}
            {open && (
                //creates a list for the dropdown options
                <ul className={styles.dropdown__menu}>
                    {/*goes thru every item in the options array
                    creates a list item for each option*/}
                    {options.map((option) => (
                        //key helps react identify each item
                        <li key={option}>
                            {/*creates a button for each option */}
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
