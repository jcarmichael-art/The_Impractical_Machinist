import { useState } from "react"
import Header_nav from "./Header_nav"
import Post_loader from "./post_loader"
import Post from "./post"

const response_list = [
    {
        id: 1,
        date: '2026-12-30',
        author: 'Jacob Carmichael',
        header: 'Leveraging concentric spindles better micro drilling.',

        //section holds most of the post data 
        sections: [
            //section 1 title
            [`# A Nerd's intro to Speeds/Feeds and What SFM is`],
            //section 1 content
            [`Micro drilling can bring a lot of issues, one of which is many a machinist's lifelong battle: speeds and feeds. The smaller the drill, the easier it is to break due to spindle misalignment, runout, and chip load.\n
            That last one is a great segue into our topic.\n
            Chip load is the size of the bite each cutting edge takes. 
            It comes down to your feed and your RPM. If you program in feed per rev, that sets the bite directly. 
            If you program in feed per minute (if you're an animal), the bite also depends on how fast the spindle is turning. 
            Machinists often call the pair "speeds and feeds."\n
            Different hole sizes usually call for different speeds and feeds, and one way to keep the math consistent is SFM, 
            or Surface Feet per Minute. When a drill spins, its outer edge moves far faster than the material near the center. 
            SFM describes the speed at that outer edge, the drill's largest diameter.\n
            This is why a 1/2" drill spinning at 1,000 RPM has a far higher SFM than a 1/16" drill at the same speed: 
            eight times higher, about 131 SFM versus 16. To run both at the same SFM, 
            the larger drill has to turn much slower than the smaller one.\n
            Your recommended SFM depends on the workpiece material, tool material, coating, 
            geometry, coolant, and more. But the rule of thumb holds: the smaller the drill, the faster it needs to spin,
            and vice versa.\n`],
            [`//`],

            ['##The problem', '##The solution'],
            //section 2 problem content
            [`When drilling, smaller and smaller drills require much higher RPM to maintain the setup's required SFM.\n
            So let's talk real numbers. Let's say you're making a 1 mm hole
            (or .03937", for those who still count in hot dogs per football field) in 316 stainless steel.
            130 SFM is a decent starting place for a carbide tool.\n
            The formula for converting SFM to RPM is:\n
            RPM = SFM × (12 / π) / diameter in inches\n
            So 130 × (12 / π) / .03937 comes out to 12,613 RPM.
            I work on larger Tsugami Swiss lathes that max out at 5,000 RPM on the live spindle and 6,000 RPM on the main,
            so neither one of my spindles is fast enough for the job.\n`
            //section 2 solution content
            ,`We need a way of significantly increasing the RPM of our spindle,
            but to many this can seem like a hard machine limit, and it is.\n
            One way of overcoming it is to install a high-frequency spindle into a dead tool post. 
            These have low horsepower but incredibly high RPM capabilities. That costs both money and installation time. But if we're drilling on center, our machine already has the capacity to do this.\n
            As mentioned above, we have a main spindle with 6,000 RPM and a live tool post with 5,000 RPM. 
            So long as our feature is concentric, we can run the two in opposite directions, 
            effectively adding their speeds together for 11,000 RPM. This comes out to around 113 SFM, 
            a little shy of the 130 we were initially gunning for. 
            Still, this trick has taken the feature from impossible to not only doable but repeatable.\n`],
            ['//'],

            ['##Some final thoughts'],
            [`There are still a few need-to-knows about this kind of setup.\n
            If you're using feed per revolution,
            remember that your machine does not know you have a second spindle running in the opposite direction. You will need to take that into account when setting your speeds and feeds.\n
            You also must be absolutely sure your second spindle is turning the opposite direction, 
            or you will be canceling out RPM from your main spindle. With both spindles turning the same way, 
            6,000 and 5,000 leave you only 1,000 RPM, about 10 SFM on this drill.\n
            Another note: more moving parts means more places for error. You will have more runout, 
            though I personally have never had this be an issue.`],
            ['//'],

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