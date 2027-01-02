
import styles from './TableOfContents.module.css'
import CullSyntax from '../helpers/CullSyntax';


export default function TableOfContents({post}){
    const post_data = []

        for (const key of Object.keys(post)) 
        {
            if (key === 'header') 
            {
                post_data.push(
                //headers will always be alone
                <div className={styles.header} key={key}>
                    <a href={`#${post[key]}`}><button>{post[key]}</button></a>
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
                        {items.map((item, index) => 
                        {
                            if (item.type === 'section-box'){
                                const cleaned_string = CullSyntax(item) 

                            return(<a key={index} href={`#${item.content}`}><button>{cleaned_string}</button></a>)
                            }
                        })}   
                        </div>)
                    })}
                    </div>
                )
    
    
            }
        }




    return (
            <div className={styles.toc}>
        {post_data}
    </div>
    )
    
}