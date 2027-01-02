import { useState } from "react"
import React from "react";
import HtmlParser from "../helpers/HtmlParser";
import TableOfContents from "./TableOfContents";

import styles from './post.module.css'


export default function Post({onAction, post}) {
    const post_data = []
    const nav_data = []
    

    for (const key of Object.keys(post)) 
    {
        if (key === 'header') 
        {
            post_data.push(
            //headers will always be alone
            <div id={`${post[key]}`} className={styles.header} key={key}>
                <h1>|{post[key]}|</h1>
                <div className={styles.meta}>
                    <h5>Date Published: {post.date}</h5>
                    <h5>Author: {post.author}</h5>
                </div>
            </div>);
        }

        else if (key === 'sections')
        {
            post_data.push
            (
                <div className={styles.row} key={key}>

                {post[key].map((items, index) => 
                {
                    return (<div className={styles.column} key={index}>
                    {items.map((item, index) => <React.Fragment key={index}><HtmlParser object={item}/></React.Fragment>)}   
                    </div>)
                })}
                <br/>
                </div>
            )


        }
    }

    return (
        <div className={styles.post}>
            <TableOfContents post={post}/>
            <div className={styles.content}>{post_data}</div>
        </div>
    );
}