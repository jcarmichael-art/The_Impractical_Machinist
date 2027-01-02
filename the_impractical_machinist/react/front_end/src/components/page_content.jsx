import { useState } from "react"
import Header_nav from "./Header_nav"
import Post_loader from "./post_loader"
import Post from "./post"

const response_list = [
    {
        id: 1,
        date: '2026-12-30',
        author: 'Jacob Carmichael',
        header: 'Leveraging concentric spindles micro drilling.',

        //section holds most of the post data 
        sections: [
            //section 1 title
            [{type: 'section-box', 
             content: `##A Nerd's intro to Speeds/Feeds and SFM`,
             color: '#4B6F44'
            }],
            [{type:'child-section-box',
              color: '#A9BA9D',
              content: `Micro drilling can bring a lot of issues. one of which is many a machinist lifelong battle, speeds and feeds.
Obviously the smaller the drill the easier it is to break due to spindle misalignment, runout and, chip load.\n
That last one is a great segue to the topic of conversation. 
Chip load is affected by a two things. Feed per rev (or feed per minute if you're an animal) and RPM (many machinist refer to the two as "speeds and feeds").\n
Differently sized holes usually call for different speeds and feeds, one method machinist use to keep the math consistent is SFM or Surface Feet per Minute. When a drill is spinning the outside of it is moving far faster than the it is close to the center of the drill, we call out specified SFM based on how fast a drill needs to be spinning at the largest diameter of the tool.\n
Larger drills like spinning slower than small ones and it is because of SFM, a 1/2In drill spinning at 1000RPM has a wildly higher SFM than a 1/16 drill rotating at the same speed. This means that the larger drill needs to slow down and the smaller drill needs to speed up to meet in the middle for their recommended SFM (The actual number of your recommended SFM can depend on material, tool material, tool coating, tool geometry, coolant type, etc.) but rule of thumb is, the smaller the drill the faster it needs to spin and vise versa.`
            }],

            [{type: 'img',
             content: '/sfm_math.jpg'
            }],


            [{type: 'section-box', 
             color: '#4B6F44',
             content: '##The problem'}, 
            {type: 'section-box',
             color: '#4B6F44',
             content: '##The solution'}],


            [{type: 'child-section-box',
              color: '#A9BA9D',
              content: `When drilling, smaller and smaller drills require much higher RPM to maintain the setup's required SFM.\n
            So let's talk real numbers. Let's say you're making a 1 mm hole
            (or .03937", for those who still count in hot dogs per football field) in 316 stainless steel.
            130 SFM is a decent starting place for a carbide tool.\n
            The formula for converting SFM to RPM is:\n
            RPM = SFM × (12 / π) / diameter in inches\n
            So 130 × (12 / π) / .03937 comes out to 12,613 RPM.
            I work on larger Tsugami Swiss lathes that max out at 5,000 RPM on the live spindle and 6,000 RPM on the main,
            so neither one of my spindles is fast enough for the job.\n`},
    

            {type: 'child-section-box',
             color: '#A9BA9D',
             content: `We need a way of significantly increasing the RPM of our spindle,
            but to many this can seem like a hard machine limit, and it is.\n
            One way of overcoming it is to install a high-frequency spindle into a dead tool post. 
            These have low horsepower but incredibly high RPM capabilities. That costs both money and installation time. But if we're drilling on center, our machine already has the capacity to do this.\n
            As mentioned above, we have a main spindle with 6,000 RPM and a live tool post with 5,000 RPM. 
            So long as our feature is concentric, we can run the two in opposite directions, 
            effectively adding their speeds together for 11,000 RPM. This comes out to around 113 SFM, 
            a little shy of the 130 we were initially gunning for. 
            Still, this trick has taken the feature from impossible to not only doable but repeatable.\n`}],

            [{type: 'section-box',
              color: '#4B6F44',
              content: '##Some final thoughts.'
            }],
            [{type: 'child-section-box',
              color: '#A9BA9D',
              content: `There are still a few need-to-knows about this kind of setup.\n
            If you're using feed per revolution,
            remember that your machine does not know you have a second spindle running in the opposite direction. You will need to take that into account when setting your speeds and feeds.\n
            You also must be absolutely sure your second spindle is turning the opposite direction, 
            or you will be canceling out RPM from your main spindle. With both spindles turning the same way, 
            6,000 and 5,000 leave you only 1,000 RPM, about 10 SFM on this drill.\n
            Another note: more moving parts means more places for error. You will have more runout, 
            though I personally have never had this be an issue.`
            }],
        ],

        footer: ''
    }
]




export default function Page_content() {
    const [hero, setHero] = useState('all_posts')
    const [post, setPost] = useState()
    return (
        <>
        <div >
            <Header_nav onAction={setHero}/>
        </div>

        <div>
        {hero === 'all_posts' ? <Post_loader onAction={setHero} setPost={setPost} postList={response_list} /> : <div></div>}
        {hero === 'single_post' ? <Post onAction={setHero} post={post}/> : <div></div>}


        </div>
        </>
    )
}