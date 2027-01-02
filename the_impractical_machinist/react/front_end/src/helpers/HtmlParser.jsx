import styles from './HtmlParser.module.css'

import GetSyntax from './GetSyntax'


export default function HtmlParser({object})
{   //this will expand just getting the rounting working
    const replacement_data = {'#': 'h1','##': 'h2', '###': 'h3', '####': 'h4', '#####': 'h5', '######': 'h6',
                              '*': 'em', '**': 'b', '***': 'b-em', '//': 'b-l',
    }

    let returnString = object.content
    let syntax = ''

    for (let i = 0; i < returnString.length; i++)
    {   
        //add the first letter into the syntax no matter what
        if (syntax.length === 0)
        {
            syntax += returnString[i]
        }
        //compare if it matches the first one.
        //the intention is to capture only the data I need to determine what html the string should be
        else if (returnString[i] === syntax[0])
        {
            syntax += returnString[i]
        }

        else {break}
    }

    let Tag = replacement_data[syntax] || 'p'
    if (Object.hasOwn(replacement_data, syntax))
        {
        returnString = returnString.replace(syntax, '')
        }


    // parent box, used for section headers
    if (object.type === 'section-box')
    {
        
        return (
        <div className={styles['section-box']} style={{background: object.color}} id={`${object.content}`}> <Tag> {returnString} </Tag></div>
        )
    }

    //child box, attaches to the parent 
    else if (object.type === 'child-section-box')
    {
        return (
        <div className={styles['child-section-box']} style={{background: object.color}}> <Tag> {returnString} </Tag></div>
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
    <Tag> {returnString} </Tag>    
    </>
    ) 



}