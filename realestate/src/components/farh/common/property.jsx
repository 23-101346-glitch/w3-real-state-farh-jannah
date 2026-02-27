import React from 'react';
import Button1 from './button';

const Property = (props) => {
    return ( <>
    <div className="propertyCard">
        <img src={props.img} alt="" />
        <div className="propertyDeets">
            <div className="location">
            </div>
            <div className="propertyCTA">
                <div>
            <h6>Starting From</h6>
                <h5>
                    {props.price}
                </h5>
                <span>
                    EGP
                </span>
                </div>
                <Button1 style2="secondarySmall" cta="Log In" />
            </div>
        </div>
    </div>
    </> );
}
 
export default Property;