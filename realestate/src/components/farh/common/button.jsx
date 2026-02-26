import React from 'react';
const Button1 = (props) => {
    return ( <>
    <button>
        <img src={props.icon} alt="" />
        {props.cta}
    </button>
    </> );
}
 
export default Button1;