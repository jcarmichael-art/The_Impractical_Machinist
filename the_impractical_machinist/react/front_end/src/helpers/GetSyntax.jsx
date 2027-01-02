

export default function GetSyntax({object}){
     const replacement_data = {'#': 'h1','##': 'h2', '###': 'h3', '####': 'h4', '#####': 'h5', '######': 'h6',
                              '*': 'em', '**': 'b', '***': 'b-em', '//': 'b-l',}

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

    if (Object.hasOwn(replacement_data, syntax))
        {
        returnString = returnString.replace(syntax, '')
        return syntax
        }

}