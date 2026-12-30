import { useState } from "react"
import React from "react";
import HtmlParser from "../helpers/HtmlParser";


export default function Post({onAction, post}) {
    const post_data = []

    for (const key of Object.keys(post)) 
    {
        if (key === 'header') 
        {
            post_data.push(
            //headers will always be alone
            <div key={key}>
                <h1>{post[key]}</h1>
            </div>
            );
        }

        else if (key === 'sections')
        {
            post_data.push
            (
                <div key={post[key]}>

                {post[key].map((items) => 
                {
                    return (<div key={items}>
                    {items.map((item) => <React.Fragment key={item}><HtmlParser string={item}/></React.Fragment>)}    
                    </div>)
                })}
                <br/>
                </div>
            )


        }
        else if (key === 'footer')
        {
            post_data.push(
            //footers will always be alone
            <div key={key}>
                <h1>{post[key]}</h1>
            </div>
            );
        }
    }

    return <div>{post_data}</div>;
}