import { useState } from "react"
import Header_nav from "./Header_nav"
import Post_loader from "./post_loader"
import Post from "./post"

const response_list = [
    {
        id: 2,
        date: '2026-11-02',
        author: 'Jacob Carmichael',
        header: 'Tapping feed is not a guess.',
        sections: [
            [
                {type: 'section-box', color: '#F2A65A', content: `##Pitch sets the feed`},
            ],
            [
                {type: 'child-section-box', color: '#FCE3C8', content: `A tap has to move one pitch for every turn. Feed per rev is 1 divided by threads per inch.
 
For a 1/4-20 tap, that is 1 / 20 = .050 inches per rev.`},
            ],
            [
                {type: 'section-box', color: '#7FC8B8', content: `##One turn, one pitch`},
            ],
            [
                {type: 'img', content: '/thread_pitch.svg'},
                {type: 'child-section-box', color: '#D5F0E9', content: `The thread advances exactly one pitch each time the tap turns once.`},
            ],
        ],
        footer: ''
    },
    {
        id: 3,
        date: '2026-11-09',
        author: 'Jacob Carmichael',
        header: 'Boring bar stickout and chatter.',
        sections: [
            [
                {type: 'section-box', color: '#7FC8B8', content: `##Short bar`},
                {type: 'section-box', color: '#F2CC5B', content: `##Long bar`},
            ],
            [
                {type: 'child-section-box', color: '#D5F0E9', content: `A short, stiff bar stays where you put it. Choke up as far as the bore allows.`},
                {type: 'child-section-box', color: '#FBEDC2', content: `Deflection grows with the cube of the length. Doubling the stickout gives about eight times the deflection.`},
            ],
            [
                {type: 'section-box', color: '#F2CC5B', content: `##Rule of thumb`},
            ],
            [
                {type: 'child-section-box', color: '#FBEDC2', content: `Steel bars are usually happy up to about 4 times their diameter. Carbide can often reach about 6.`},
            ],
            [
                {type: 'section-box', color: '#93BCEB', content: `##Seeing it`},
            ],
            [
                {type: 'img', content: '/boring_bar.svg'},
                {type: 'child-section-box', color: '#DCEAFA', content: `Twice the stickout bends far more than twice as much.`},
            ],
        ],
        footer: ''
    },
    {
        id: 4,
        date: '2026-11-16',
        author: 'Jacob Carmichael',
        header: 'A picture before the words.',
        sections: [
            [
                {type: 'img', content: '/opposed_spindles.svg'},
            ],
            [
                {type: 'section-box', color: '#F2CC5B', content: `##Why the image came first`},
            ],
            [
                {type: 'child-section-box', color: '#FBEDC2', content: `This post checks that an image at the top of the sections sits correctly under the header.`},
            ],
        ],
        footer: ''
    },
    {
        id: 5,
        date: '2026-11-23',
        author: 'Jacob Carmichael',
        header: 'Thermal growth on long aluminum parts.',
        sections: [
            [
                {type: 'section-box', color: '#93BCEB', content: `##Warm parts measure big`},
            ],
            [
                {type: 'img', content: '/thermal_growth.svg'},
                {type: 'child-section-box', color: '#DCEAFA', content: `Aluminum grows about .000013 inches per inch for each degree F.
 
A 4 inch feature that is 20 degrees warm reads about .001 inches large.`},
            ],
        ],
        footer: ''
    },
    {
        id: 6,
        date: '2026-11-30',
        author: 'Jacob Carmichael',
        header: 'Three ways to break a chip.',
        sections: [
            [
                {type: 'section-box', color: '#EE9C8F', content: `##Feed`},
                {type: 'section-box', color: '#A8CF73', content: `##Geometry`},
                {type: 'section-box', color: '#F2A65A', content: `##Pecking`},
            ],
            [
                {type: 'child-section-box', color: '#FADDD8', content: `A heavier feed makes a thicker chip that snaps more easily.`},
                {type: 'child-section-box', color: '#E3F1CD', content: `Pick a chipbreaker made for your depth of cut.`},
                {type: 'child-section-box', color: '#FCE3C8', content: `In a hole, peck to stop long strings from packing the flutes.`},
            ],
        ],
        footer: ''
    },
    {
        id: 7,
        date: '2026-12-04',
        author: 'Jacob Carmichael',
        header: 'Headings with no notes.',
        sections: [
            [
                {type: 'section-box', color: '#A8CF73', content: `##First heading`},
            ],
            [
                {type: 'section-box', color: '#F2A65A', content: `##Second heading`},
                {type: 'section-box', color: '#7FC8B8', content: `##Third heading`},
            ],
            [
                {type: 'section-box', color: '#7FC8B8', content: `###A smaller heading`},
            ],
        ],
        footer: ''
    },
    {
        id: 8,
        date: '2026-12-09',
        author: 'Jacob Carmichael',
        header: 'Notes with no heading.',
        sections: [
            [
                {type: 'section-box', color: '#F2A65A', content: `##One parent, then a picture and notes`},
            ],
            [
                {type: 'img', content: '/opposed_spindles.svg'},
                {type: 'child-section-box', color: '#FCE3C8', content: `The photo and this paragraph share a row under a single parent box.`},
            ],
            [
                {type: 'section-box', color: '#7FC8B8', content: `##A second round`},
            ],
            [
                {type: 'child-section-box', color: '#D5F0E9', content: `A paragraph on the left this time, with the photo on the right.`},
                {type: 'img', content: '/boring_bar.svg'},
            ],
        ],
        footer: ''
    },
    {
        id: 9,
        date: '2026-12-15',
        author: 'Jacob Carmichael',
        header: 'Soft jaws that actually run true.',
        sections: [
            [
                {type: 'section-box', color: '#7FC8B8', content: `##Bore them how you use them`},
            ],
            [
                {type: 'child-section-box', color: '#D5F0E9', content: `Bore soft jaws while they are clamped at the same pressure you will run, on a ring or slug that takes up the jaw travel.`},
            ],
            [
                {type: 'section-box', color: '#F2CC5B', content: `##Give parts a stop`},
            ],
            [
                {type: 'img', content: '/soft_jaws.svg'},
                {type: 'child-section-box', color: '#FBEDC2', content: `Bore to the part diameter and add a shoulder so every part seats at the same depth.`},
            ],
            [
                {type: 'section-box', color: '#93BCEB', content: `##Put them back the same way`},
            ],
            [
                {type: 'child-section-box', color: '#DCEAFA', content: `Mark the jaws and their serration position so they go back where they came from.`},
            ],
        ],
        footer: ''
    },
    {
        id: 10,
        date: '2026-12-21',
        author: 'Jacob Carmichael',
        header: 'Surface finish from feed and nose radius.',
        sections: [
            [
                {type: 'img', content: '/surface_finish.svg'},
                {type: 'img', content: '/surface_finish.svg'},
            ],
            [
                {type: 'section-box', color: '#F2CC5B', content: `##The estimate`},
                {type: 'section-box', color: '#93BCEB', content: `##The catch`},
            ],
            [
                {type: 'child-section-box', color: '#FBEDC2', content: `Theoretical peak height is feed squared divided by 8 times the nose radius.
 
At .005 IPR with a .0156 radius, that is about .0002 inches.`},
                {type: 'child-section-box', color: '#DCEAFA', content: `Real finishes depend on material, tool wear and rigidity, so treat the number as a best case.`},
            ],
        ],
        footer: ''
    },
    {
        id: 11,
        date: '2026-12-28',
        author: 'Jacob Carmichael',
        header: 'A very long title to check how the header and contents list handle text that has to wrap onto several lines.',
        sections: [
            [
                {type: 'section-box', color: '#93BCEB', content: `#A level one heading`},
            ],
            [
                {type: 'child-section-box', color: '#DCEAFA', content: `A short note.`},
            ],
            [
                {type: 'section-box', color: '#EE9C8F', content: `##A level two heading with a long name that should wrap in the contents list`},
            ],
            [
                {type: 'child-section-box', color: '#FADDD8', content: `This paragraph is filler to make the page long enough to test the sticky header and contents list while scrolling.
 
This paragraph is filler to make the page long enough to test the sticky header and contents list while scrolling.
 
This paragraph is filler to make the page long enough to test the sticky header and contents list while scrolling.
 
This paragraph is filler to make the page long enough to test the sticky header and contents list while scrolling.
 
This paragraph is filler to make the page long enough to test the sticky header and contents list while scrolling.
 
This paragraph is filler to make the page long enough to test the sticky header and contents list while scrolling.
 
This paragraph is filler to make the page long enough to test the sticky header and contents list while scrolling.
 
This paragraph is filler to make the page long enough to test the sticky header and contents list while scrolling.`},
            ],
            [
                {type: 'img', content: '/opposed_spindles.svg'},
            ],
            [
                {type: 'section-box', color: '#A8CF73', content: `##The end`},
            ],
        ],
        footer: ''
    },
    {
        id: 12,
        date: '2027-01-01',
        author: 'Jacob Carmichael',
        header: 'Every heading level.',
        sections: [
            [
                {type: 'section-box', color: '#EE9C8F', content: `#Level one`},
            ],
            [
                {type: 'child-section-box', color: '#FADDD8', content: `##Level two inside a child box`},
            ],
            [
                {type: 'section-box', color: '#A8CF73', content: `###Level three`},
            ],
            [
                {type: 'child-section-box', color: '#E3F1CD', content: `####Level four`},
            ],
            [
                {type: 'section-box', color: '#F2A65A', content: `#####Level five`},
            ],
            [
                {type: 'child-section-box', color: '#FCE3C8', content: `######Level six`},
            ],
        ],
        footer: ''
    },
    {
        id: 13,
        date: '2027-01-01',
        author: 'Jacob Carmichael',
        header: 'Emphasis on the shop floor.',
        sections: [
            [
                {type: 'section-box', color: '#A8CF73', content: `##Italic`},
            ],
            [
                {type: 'child-section-box', color: '#E3F1CD', content: `*Sneak up on your offset.`},
            ],
            [
                {type: 'section-box', color: '#F2A65A', content: `##Bold`},
            ],
            [
                {type: 'child-section-box', color: '#FCE3C8', content: `**Stop the spindle before you measure.`},
            ],
            [
                {type: 'section-box', color: '#7FC8B8', content: `##Bold italic`},
            ],
            [
                {type: 'child-section-box', color: '#D5F0E9', content: `***Never leave the chuck key in the chuck.`},
            ],
            [
                {type: 'section-box', color: '#F2CC5B', content: `##Large bold`},
            ],
            [
                {type: 'img', content: '/thread_pitch.svg'},
                {type: 'child-section-box', color: '#FBEDC2', content: `//Check your work offset.`},
            ],
            [
                {type: 'section-box', color: '#93BCEB', content: `##Plain`},
            ],
            [
                {type: 'child-section-box', color: '#DCEAFA', content: `Plain text, to compare against the others.`},
            ],
        ],
        footer: ''
    },
    {
        id: 14,
        date: '2027-01-01',
        author: 'Jacob Carmichael',
        header: 'Side by side styles.',
        sections: [
            [
                {type: 'section-box', color: '#F2A65A', content: `##Do this`},
                {type: 'section-box', color: '#7FC8B8', content: `##Not that`},
            ],
            [
                {type: 'child-section-box', color: '#FCE3C8', content: `**Indicate the bar before you cut.`},
                {type: 'child-section-box', color: '#D5F0E9', content: `*Assume it runs true because it did yesterday.`},
            ],
            [
                {type: 'section-box', color: '#7FC8B8', content: `###Quick`},
                {type: 'section-box', color: '#F2CC5B', content: `###Careful`},
                {type: 'section-box', color: '#93BCEB', content: `###Both`},
            ],
            [
                {type: 'child-section-box', color: '#D5F0E9', content: `//Rough it.`},
                {type: 'child-section-box', color: '#FBEDC2', content: `*Finish it.`},
                {type: 'child-section-box', color: '#DCEAFA', content: `***Measure it.`},
            ],
        ],
        footer: ''
    },
    {
        id: 15,
        date: '2027-01-01',
        author: 'Jacob Carmichael',
        header: 'Markers in the middle of text.',
        sections: [
            [
                {type: 'section-box', color: '#7FC8B8', content: `##Only the start should count`},
            ],
            [
                {type: 'img', content: '/soft_jaws.svg'},
                {type: 'child-section-box', color: '#D5F0E9', content: `A C# macro and 4 * 3 should print as typed.`},
            ],
            [
                {type: 'section-box', color: '#F2CC5B', content: `##Only the first marker is removed`},
            ],
            [
                {type: 'child-section-box', color: '#FBEDC2', content: `**So 2 ** 3 keeps its stars.`},
            ],
            [
                {type: 'section-box', color: '#93BCEB', content: `##Slashes survive`},
            ],
            [
                {type: 'child-section-box', color: '#DCEAFA', content: `//Paths like /sfm_math.jpg keep their slash.`},
            ],
        ],
        footer: ''
    },
    {
        id: 16,
        date: '2027-01-01',
        author: 'Jacob Carmichael',
        header: 'Styled headings without children.',
        sections: [
            [
                {type: 'section-box', color: '#F2CC5B', content: `*An italic box`},
            ],
            [
                {type: 'section-box', color: '#93BCEB', content: `**A bold box`},
                {type: 'section-box', color: '#EE9C8F', content: `***A bold italic box`},
            ],
            [
                {type: 'section-box', color: '#EE9C8F', content: `//A large bold box`},
            ],
            [
                {type: 'section-box', color: '#A8CF73', content: `An unmarked box`},
            ],
        ],
        footer: ''
    },
    {
        id: 17,
        date: '2027-01-01',
        author: 'Jacob Carmichael',
        header: 'The long one: a table of contents stress test.',
        sections: [
            [
                {type: 'section-box', color: '#93BCEB', content: `##1. Reading the print`},
            ],
            [
                {type: 'child-section-box', color: '#DCEAFA', content: `This is filler text to give the section some height so you can scroll and watch the contents list.
 
Click an entry on the left and check that the heading lands below the header instead of behind it.
 
Then scroll to the bottom and make sure the list is still reachable.`},
            ],
            [
                {type: 'section-box', color: '#EE9C8F', content: `##2. Picking the stock`},
            ],
            [
                {type: 'child-section-box', color: '#FADDD8', content: `This is filler text to give the section some height so you can scroll and watch the contents list.
 
Click an entry on the left and check that the heading lands below the header instead of behind it.
 
Then scroll to the bottom and make sure the list is still reachable.`},
            ],
            [
                {type: 'section-box', color: '#A8CF73', content: `##3. Workholding`},
            ],
            [
                {type: 'child-section-box', color: '#E3F1CD', content: `This is filler text to give the section some height so you can scroll and watch the contents list.
 
Click an entry on the left and check that the heading lands below the header instead of behind it.
 
Then scroll to the bottom and make sure the list is still reachable.`},
            ],
            [
                {type: 'section-box', color: '#F2A65A', content: `##4. Bar stickout`},
            ],
            [
                {type: 'child-section-box', color: '#FCE3C8', content: `This is filler text to give the section some height so you can scroll and watch the contents list.
 
Click an entry on the left and check that the heading lands below the header instead of behind it.
 
Then scroll to the bottom and make sure the list is still reachable.`},
            ],
            [
                {type: 'section-box', color: '#7FC8B8', content: `##5. Work offsets`},
            ],
            [
                {type: 'child-section-box', color: '#D5F0E9', content: `This is filler text to give the section some height so you can scroll and watch the contents list.
 
Click an entry on the left and check that the heading lands below the header instead of behind it.
 
Then scroll to the bottom and make sure the list is still reachable.`},
            ],
            [
                {type: 'section-box', color: '#F2CC5B', content: `##6. Tool offsets`},
            ],
            [
                {type: 'child-section-box', color: '#FBEDC2', content: `This is filler text to give the section some height so you can scroll and watch the contents list.
 
Click an entry on the left and check that the heading lands below the header instead of behind it.
 
Then scroll to the bottom and make sure the list is still reachable.`},
            ],
            [
                {type: 'section-box', color: '#93BCEB', content: `##7. Spot drilling`},
            ],
            [
                {type: 'child-section-box', color: '#DCEAFA', content: `This is filler text to give the section some height so you can scroll and watch the contents list.
 
Click an entry on the left and check that the heading lands below the header instead of behind it.
 
Then scroll to the bottom and make sure the list is still reachable.`},
            ],
            [
                {type: 'section-box', color: '#EE9C8F', content: `##8. Micro drilling`},
            ],
            [
                {type: 'child-section-box', color: '#FADDD8', content: `This is filler text to give the section some height so you can scroll and watch the contents list.
 
Click an entry on the left and check that the heading lands below the header instead of behind it.
 
Then scroll to the bottom and make sure the list is still reachable.`},
            ],
            [
                {type: 'section-box', color: '#A8CF73', content: `##9. Peck cycles`},
            ],
            [
                {type: 'child-section-box', color: '#E3F1CD', content: `This is filler text to give the section some height so you can scroll and watch the contents list.
 
Click an entry on the left and check that the heading lands below the header instead of behind it.
 
Then scroll to the bottom and make sure the list is still reachable.`},
            ],
            [
                {type: 'section-box', color: '#F2A65A', content: `##10. Boring`},
            ],
            [
                {type: 'child-section-box', color: '#FCE3C8', content: `This is filler text to give the section some height so you can scroll and watch the contents list.
 
Click an entry on the left and check that the heading lands below the header instead of behind it.
 
Then scroll to the bottom and make sure the list is still reachable.`},
            ],
            [
                {type: 'section-box', color: '#7FC8B8', content: `##11. Threading`},
            ],
            [
                {type: 'child-section-box', color: '#D5F0E9', content: `This is filler text to give the section some height so you can scroll and watch the contents list.
 
Click an entry on the left and check that the heading lands below the header instead of behind it.
 
Then scroll to the bottom and make sure the list is still reachable.`},
            ],
            [
                {type: 'section-box', color: '#F2CC5B', content: `##12. Tapping`},
            ],
            [
                {type: 'child-section-box', color: '#FBEDC2', content: `This is filler text to give the section some height so you can scroll and watch the contents list.
 
Click an entry on the left and check that the heading lands below the header instead of behind it.
 
Then scroll to the bottom and make sure the list is still reachable.`},
            ],
            [
                {type: 'section-box', color: '#93BCEB', content: `##13. Parting off`},
            ],
            [
                {type: 'child-section-box', color: '#DCEAFA', content: `This is filler text to give the section some height so you can scroll and watch the contents list.
 
Click an entry on the left and check that the heading lands below the header instead of behind it.
 
Then scroll to the bottom and make sure the list is still reachable.`},
            ],
            [
                {type: 'section-box', color: '#EE9C8F', content: `##14. Chip control`},
            ],
            [
                {type: 'child-section-box', color: '#FADDD8', content: `This is filler text to give the section some height so you can scroll and watch the contents list.
 
Click an entry on the left and check that the heading lands below the header instead of behind it.
 
Then scroll to the bottom and make sure the list is still reachable.`},
            ],
            [
                {type: 'section-box', color: '#A8CF73', content: `##15. Coolant`},
            ],
            [
                {type: 'child-section-box', color: '#E3F1CD', content: `This is filler text to give the section some height so you can scroll and watch the contents list.
 
Click an entry on the left and check that the heading lands below the header instead of behind it.
 
Then scroll to the bottom and make sure the list is still reachable.`},
            ],
            [
                {type: 'section-box', color: '#F2A65A', content: `##16. Surface finish`},
            ],
            [
                {type: 'child-section-box', color: '#FCE3C8', content: `This is filler text to give the section some height so you can scroll and watch the contents list.
 
Click an entry on the left and check that the heading lands below the header instead of behind it.
 
Then scroll to the bottom and make sure the list is still reachable.`},
            ],
            [
                {type: 'section-box', color: '#7FC8B8', content: `##17. Measuring parts`},
            ],
            [
                {type: 'child-section-box', color: '#D5F0E9', content: `This is filler text to give the section some height so you can scroll and watch the contents list.
 
Click an entry on the left and check that the heading lands below the header instead of behind it.
 
Then scroll to the bottom and make sure the list is still reachable.`},
            ],
            [
                {type: 'section-box', color: '#F2CC5B', content: `##18. Tool wear`},
            ],
            [
                {type: 'child-section-box', color: '#FBEDC2', content: `This is filler text to give the section some height so you can scroll and watch the contents list.
 
Click an entry on the left and check that the heading lands below the header instead of behind it.
 
Then scroll to the bottom and make sure the list is still reachable.`},
            ],
            [
                {type: 'section-box', color: '#93BCEB', content: `##19. A deliberately long heading to see how wrapping behaves in the contents list`},
            ],
            [
                {type: 'child-section-box', color: '#DCEAFA', content: `This is filler text to give the section some height so you can scroll and watch the contents list.
 
Click an entry on the left and check that the heading lands below the header instead of behind it.
 
Then scroll to the bottom and make sure the list is still reachable.`},
            ],
            [
                {type: 'section-box', color: '#EE9C8F', content: `##20. Final checklist`},
            ],
            [
                {type: 'child-section-box', color: '#FADDD8', content: `This is filler text to give the section some height so you can scroll and watch the contents list.
 
Click an entry on the left and check that the heading lands below the header instead of behind it.
 
Then scroll to the bottom and make sure the list is still reachable.`},
            ],
        ],
        footer: ''
    },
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
             color: '#87A96B'
            }],
            [{type:'child-section-box',
              color: '#A9BA9D',
              content: `Micro drilling can bring a lot of issues. one of which is many a machinist lifelong battle, speeds and feeds.
Obviously the smaller the drill the easier it is to break due to spindle misalignment, runout and, chip load.\n
That last one is a great segue to the topic of conversation. 
Chip load is affected by a two things. Feed per rev (or feed per minute if you're an animal) and RPM (many machinist refer to the two as "speeds and feeds").\n
Differently sized holes usually call for different speeds and feeds, one method machinist use to keep the math consistent is SFM or Surface Feet per Minute. When a drill is spinning the outside of it is moving far faster than the it is close to the center of the drill, we call out specified SFM based on how fast a drill needs to be spinning at the largest diameter of the tool.\n
Larger drills like spinning slower than small ones and it is because of SFM, a 1/2In drill spinning at 1000RPM has a wildly higher SFM than a 1/16 drill rotating at the same speed. This means that the larger drill needs to slow down and the smaller drill needs to speed up to meet in the middle for their recommended SFM (The actual number of your recommended SFM can depend on material, tool material, tool coating, tool geometry, coolant type, etc.) but rule of thumb is, the smaller the drill the faster it needs to spin and vise versa.`
            },{type: 'img',
             content: '/sfm_math.jpg'
            }],



            [{type: 'section-box', 
             color: '#87A96B',
             content: '##The problem'}, 
            {type: 'section-box',
             color: '#87A96B',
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
              color: '#87A96B',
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
    },
    {
    id: 18,
    date: '2027-01-02',
    author: 'Jacob Carmichael',
    header: 'Your phone can hear chatter. Let it pick your RPM.',
    sections: [
        [{type: 'section-box', color: '#F2CC5B', content: '##That noise is a number'}],
        [{type: 'child-section-box', color: '#FBEDC2', content: `Chatter sounds like pure anger, but it is usually one dominant pitch. Pitch is frequency, and frequency is something you can do math with.
 
No accelerometer, no tap hammer, no software budget. A free spectrum analyzer app on your phone is enough to get a starting point.`}],
 
        [{type: 'section-box', color: '#F2A65A', content: '##Why it feeds itself'}],
        [{type: 'img', content: '/chatter_waves.svg'},
         {type: 'child-section-box', color: '#FCE3C8', content: `A vibrating tool leaves a wavy surface. The next tooth cuts through those waves while it is vibrating too.
 
If the two waves line up, the chip stays about the same thickness. If they don't, the chip gets thick and thin, which pushes the tool harder, which makes bigger waves.
 
Change the spindle speed and you change how the waves line up.`}],
 
        [{type: 'section-box', color: '#7FC8B8', content: '##Listen'},
         {type: 'section-box', color: '#93BCEB', content: '##Calculate'}],
        [{type: 'child-section-box', color: '#D5F0E9', content: `Close the doors and hold the phone outside the guarding.
 
Record the spectrum while the cut is chattering, and note the tallest peak that isn't there when the spindle runs in air.
 
Ignore peaks that match your tooth passing frequency:
RPM × flutes / 60`},
         {type: 'child-section-box', color: '#DCEAFA', content: `Speeds worth trying:
 
RPM = 60 × Hz / (flutes × k)
 
Hz is the chatter peak. k is any whole number: 1, 2, 3 and so on.
 
It is the number of whole vibration waves that fit between one tooth and the next.`}],
 
        [{type: 'section-box', color: '#A8CF73', content: '##Work the example'}],
        [{type: 'child-section-box', color: '#E3F1CD', content: `A 4 flute end mill in a live tool is screaming at 1,200 Hz.
 
60 × 1,200 / 4 = 18,000. Now divide by k.
 
k = 3 gives 6,000 RPM. Too fast for a 5,000 RPM live spindle.
k = 4 gives 4,500 RPM. Try this one first.
k = 5 gives 3,600 RPM.
k = 6 gives 3,000 RPM.`}],
        [{type: 'img', content: '/sweet_spots.svg'}],
 
        [{type: 'section-box', color: '#EE9C8F', content: '##Keep the bite the same'}],
        [{type: 'child-section-box', color: '#FADDD8', content: `When you change RPM, change your feed per minute with it.
 
Feed (IPM) = RPM × flutes × chip load
 
At .001 inches per tooth, 4,500 RPM and 4 flutes, that is 18 IPM. If you program in feed per rev, it stays at .004 and takes care of itself.`}],
 
        [{type: 'section-box', color: '#F2CC5B', content: '##Still singing?'}],
        [{type: 'child-section-box', color: '#FBEDC2', content: `Record it again. The chatter pitch often shifts a little at the new speed, so run the math once more with the new number.
 
This trick works best when there are only a few waves per tooth. At very low speeds k gets large, the good spots crowd together, and they help much less.`}],
 
        [{type: 'section-box', color: '#F2A65A', content: '##Before you blame the speed'}],
        [{type: 'child-section-box', color: '#FCE3C8', content: `**Speed will not fix a loose setup. Check stickout, holder, collet and workholding first.`}],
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