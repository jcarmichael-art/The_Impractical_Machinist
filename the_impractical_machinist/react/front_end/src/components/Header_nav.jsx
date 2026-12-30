import { useState } from "react"

export default function Header_nav({onAction}) {
    return(
        <>
        <h1>Header Nav</h1>        
        <button onClick={() => onAction('all_posts')}>Home</button>
        </>
    )
}