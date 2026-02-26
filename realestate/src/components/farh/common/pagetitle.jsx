import React from 'react';
const PTitle = (props) => {
    return ( <h1>{props.text}
        <span>{props.italic}</span>
    </h1> );
}
 
export default PTitle;