import React from 'react';
import './home.css'
import Navbar from '../components/farh/layout/nav';


import Stat from './../components/farh/common/herofloat';
import Button1 from '../components/farh/common/button';

import heroimg1 from './../assets/heroimg02.png'
import arrow1 from './../assets/arrow.svg'
import SecHead from '../components/farh/layout/secHeading';

const Home = () => {
    return ( <>
        <Navbar />
        <main>
            <section>
                <div className="container hero">
                    <h1>
                Your new <span>home</span> is with us.
            </h1>
                <img className='heroimg1' src={heroimg1} alt="" />
                    <Stat num="87+" title="Original Sites" style1="stat1" />
                    <Stat num="25" title="Installations" style1="stat2" />
                <Button1 className="heroBtn" style2="btn1"  cta="Start Exploring" icon={arrow1} />
                </div>
            </section>
            <section>
                <div className="container">
                    <SecHead style3='secHeading1' title='Why choose us?' sub1="The real deal." sub2="Explore handpicked residential and commercial projects across Egypt." />
                </div>
            </section>
        </main>
    </> );
}
 
export default Home;