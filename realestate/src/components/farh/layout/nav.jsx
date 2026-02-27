import React from 'react';
import './nav.css'
import logo from './../../../assets/logo.svg';
import Navitem1 from '../common/navitem';
import Button1 from '../common/button';
const Navbar = () => {
    return ( <>
    <header>
        <div className="logo">
            <img src={logo} alt="" />
        </div>
       <nav>
         <ul>
            <Navitem1 link="/" title="Home" />
            <Navitem1 link="/properties" title="Properties" />
            <Navitem1 link="/details" title="Details" />
        </ul>
       </nav>
<div className="btnFlex">
        <Button1 style2="secondarySmall" cta="Log In" />
        <Button1 style2="primarySmall" cta="Start Exploring" />

</div>
    </header>
    </> );
}
export default Navbar;