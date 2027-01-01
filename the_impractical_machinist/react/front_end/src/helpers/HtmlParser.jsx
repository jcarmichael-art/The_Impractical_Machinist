import styles from './HtmlParser.module.css'


export default function HtmlParser({string})
{   //this will expand just getting the rounting working
    const replacement_data = {'#': 'h1','##': 'h2', '###': 'h3', '####': 'h4', '#####': 'h5', '######': 'h6',
                              '*': 'em', '**': 'b', '***': 'b-em', '//': 'b-l',
    }

    let returnString = string
    let syntax = ''

    for (let i = 0; i < string.length; i++)
    {   
        //add the first letter into the syntax no matter what
        if (syntax.length === 0)
        {
            syntax += string[i]
        }
        //compare if it matches the first one.
        //the intention is to capture only the data I need to determine what html the string should be
        else if (string[i] === syntax[0])
        {
            syntax += string[i]
        }

        else {break}
    }

    let Tag = replacement_data[syntax] || 'p'
    if (Object.hasOwn(replacement_data, syntax))
        {
        returnString = returnString.replace(syntax, '')
        }

    return (
    <>
    <Tag> {returnString} </Tag>    
    </>
    ) 



}