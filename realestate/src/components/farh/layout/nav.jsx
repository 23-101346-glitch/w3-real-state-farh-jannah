import React from 'react';
import './nav.css'
import logo from './../../../assets/logo.svg';
import Navitem1 from '../common/navitem';
const Navbar = () => {
    return ( <>
    <header>
        <div className="logo">
            <img src={logo} alt="" />
        </div>
        <ul>
            <Navitem1 link="/" title="Home" />
            <Navitem1 link="/properties" title="Properties" />
            <Navitem1 link="/details" title="Details" />
        </ul>
    </header>
    </> );
}
export default Navbar;