import React from 'react';
const Navitem1 = (props) => {
    return ( <li>
        <a href={props.link}>
            {props.title}
        </a>
    </li> );
}
 
export default Navitem1;