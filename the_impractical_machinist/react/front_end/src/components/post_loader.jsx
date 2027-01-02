import { useState } from "react"

import styles from './post_loader.module.css'

export default function Post_loader({onAction, setPost, postList}) {
    return (
        <>
        <div className={styles.container}>
            {postList.map(post => <div key={post.id}>
                                  <h3>{post.header}</h3>
                                  <button onClick={() => {onAction('single_post'), setPost(post)}}><p>see post</p></button>
                                  </div>)}
        </div>
        </>
    )
}