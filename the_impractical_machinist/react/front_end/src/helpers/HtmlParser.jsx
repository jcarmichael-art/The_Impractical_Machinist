import styles from './HtmlParser.module.css'

import GetSyntax from './GetSyntax'
import CullSyntax from './CullSyntax'


export default function HtmlParser({object})
{   //this will expand just getting the rounting working
    const replacement_data = {'#': 'h1','##': 'h2', '###': 'h3', '####': 'h4', '#####': 'h5', '######': 'h6',
                              '*': 'em', '**': 'b', '***': 'b-em', '//': 'b-l',
    }

    let Tag = GetSyntax(object)
    let cleaned_string = CullSyntax(object)

    // parent box, used for section headers
    if (object.type === 'section-box')
    {
        
        return (
        <div className={styles['section-box']} style={{background: object.color}} id={`${object.content}`}> <Tag> {cleaned_string} </Tag></div>
        )
    }

    //child box, attaches to the parent 
    else if (object.type === 'child-section-box')
    {
        return (
        <div className={styles['child-section-box']} style={{background: object.color}}> <Tag> {cleaned_string} </Tag></div>
        )   
    }

    else if (object.type === 'img')
    {
        return(
            <img className={styles.image} src={object.content}></img>
        )
    }


    return (
    <>
    <Tag> {object.content} </Tag>    
    </>
    ) 



}