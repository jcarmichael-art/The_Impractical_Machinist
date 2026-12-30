import { useState } from "react"
import Header_nav from "./Header_nav"
import Post_loader from "./post_loader"
import Post from "./post"

const response_list = [
    {
        id: 1,
        header: 'Why Your Morning Routine Matters',

        //section holds most of the post data 
        sections: [
            //section 1
            ['# heading 1', '## heading 2', '### heading 3'],
            //section 2
            ['# heading 1 this is to be sure I am mapping through my data correctly']
        ],

        footer: 'A better day does not need a perfect morning, just a calmer start.'
    }
]




export default function Page_content() {
    const [hero, setHero] = useState('all_posts')
    const [post, setPost] = useState()
    return (
        <>
        <div>
            <Header_nav onAction={setHero}/>
        </div>

        <div>
        {hero === 'all_posts' ? <Post_loader onAction={setHero} setPost={setPost} postList={response_list} /> : <div></div>}
        {hero === 'single_post' ? <Post onAction={setHero} post={post}/> : <div></div>}


        </div>
        </>
    )
}