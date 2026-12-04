// It breaks when I remove it because I have handleClick and useState
// My component is button so it needs both so without client it'll kill itself
"use client";

import Icon from "@/components/ui/Icon";
import styles from "./IconButton.module.css";
import { useState } from "react";

export default function IconButton({ icon, label, onClick, size = "md", disabled = false }) {
  const [showMessage, setShowMessage] = useState(false);

  // The handleClick function is called when the button is literally clicked.
  function handleClick(event) {
    console.log("clicked");
    onClick?.(event);
    setShowMessage(true);
    }
  return (
    <button
      type="button"
      // the base style and its size like the medium button or the button--medium in css
      className={styles.button}
      onClick={handleClick}
      // An icon has no visible text, so screen readers need a label.
      aria-label={label}
      title={label}
    >
      <Icon name={icon} />
      {showMessage && <span className={styles.message}>You clicked {label}</span>}
      {/* Message is suppose to indicate when you open up a new page, but my component is just a button. 
      So the message is confirming you clicked it, and it will open up that said page or command.  */}
    </button>
  );
}
