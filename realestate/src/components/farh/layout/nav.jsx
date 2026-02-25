import React from 'react';
import Navitem1 from '../common/navitem';
const Navbar = () => {
    return ( <>
    <header>
        <div className="logo">
            <img src="" alt="" />
        </div>
        <ul>
            <Navitem1 link="/home" title="Home" />
            <Navitem1 link="/home" title="Home" />
            <Navitem1 link="/home" title="Home" />
        </ul>
    </header>
    </> );
}
export default Navbar;