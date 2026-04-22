import React, { useEffect } from 'react';
import { MathComponent } from 'mathjax-react';

const MathJaxComponent = function(math){

    math = math.replace(/\n/g, '<br/>');
    var parts = math.split(/(\$.*?\$)/g).filter(Boolean);

    parts = parts.map((part, index) => {
        if (part.startsWith('$') && part.endsWith('$')) {
            return <MathComponent key={index} tex={part.slice(1, -1)} display={false}/>;
        }
        return <span dangerouslySetInnerHTML={{ __html: part}}>
        </span>;
    });
    return parts;
}
export default MathJaxComponent;

