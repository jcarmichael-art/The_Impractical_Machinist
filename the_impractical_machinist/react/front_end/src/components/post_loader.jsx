import { useState } from "react"

export default function Post_loader({onAction, setPost, postList}) {
    return (
        <>
        <div>
            {postList.map(post => <div key={post.id}>
                                  <h3>{post.header}</h3>
                                  <button onClick={() => {onAction('single_post'), setPost(post)}}><p>see post</p></button>
                                  </div>)}
            <h1>hi</h1>
        </div>
        </>
    )
}