"use client";

import { useState } from "react";
import styles from "./Tabs.module.css";

//export --> { [], logo, heading, title} = receive the props from the page.jsx
export default function Tabs({ tabs = [], logo, heading, title }) {
  
  //(tabs[0]?.label) --> start from the 0 object and if there is something grab the label inside the label by dot notation
  const [activeLabel, setActiveLabel] = useState(tabs[0]?.label);
  const active = tabs.find((t) => t.label === activeLabel);

  return (
    <div className={styles.box}>

      <div className={styles.sidebar}>
        <div className={styles.brand}>
              {logo && <img src={logo} alt="" className={styles.logo} />}
              <p className={styles.heading}>{heading}</p>
        </div>
        <p className={styles.title}>{title}</p>
      
        {tabs.map((tab) => (
          <button
            key={tab.label}
            type="button"
            role="tab"
            aria-selected={tab.label === activeLabel}
            className={tab.label === activeLabel ? `${styles.tab} ${styles.active}` : styles.tab}
            onClick={() => setActiveLabel(tab.label)}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" className={styles.panel}>
        {active?.content}
      </div>
    </div>
  );
}

