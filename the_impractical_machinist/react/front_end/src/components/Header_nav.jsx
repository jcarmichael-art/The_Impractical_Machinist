import { useState } from "react"

import styles from './Header_nav.module.css'

export default function Header_nav({onAction}) {
    return(
        <div className={styles.Header_nav}>
        <button onClick={() => onAction('all_posts')}>Home</button>
        <h1>The Impractical Machinist</h1>      
        </div>
    )
}