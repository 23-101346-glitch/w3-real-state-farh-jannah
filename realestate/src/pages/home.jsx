import React from 'react';
import './home.css'
import Navbar from '../components/farh/layout/nav';


import Stat from './../components/farh/common/herofloat';
import Button1 from '../components/farh/common/button';

import heroimg1 from './../assets/heroimg02.png'
import arrow1 from './../assets/arrow.svg'
import SecHead from '../components/farh/layout/secHeading';
import Whychoose from '../components/janna/common/whychoose';
import b7 from '../assets/whhyicon1.svg'
import b8 from "../assets/whychoose2.png"
import b9 from "../assets/whychoose3.png"
import Footer from '../components/janna/layout/footer';
const Home = () => {
    return ( <>
        <Navbar />
        <main>
            <section>
                <div className="container hero">
                    <h1>
                Your new <span>home</span> is with us.
            </h1>
<div className="heroimg1">
                <img  src={heroimg1} alt="" />
                <div></div>
    </div>                    <Stat num="87+" title="Original Sites" style1="stat1" />
                    <Stat num="25" title="Installations" style1="stat2" />
                <Button1 className="heroBtn" style2="btn1"  cta="Start Exploring" icon={arrow1} />
                </div>
            </section>
            <section>
               <div className='whychooseussec'>
                 <div className="container">
                    <SecHead style3='secHeading1' title='Why choose us?' sub1="The real deal." sub2="Explore handpicked residential and commercial projects across Egypt." />   
                </div>
                <div className='whychooseusdiv1'>
                        <Whychoose 
                        whyicon ={b7}
                        whytitle="Excellence"
                        whyp="We are committed to delivering unmatched craftsmanship and precision in every project we undertake."
                        />
                         <Whychoose 
                        whyicon ={b8}
                        whytitle="Personalization"
                        whyp="We are committed to delivering unmatched craftsmanship and precision in every project we undertake."
                        />
                         <Whychoose 
                        whyicon ={b9}
                        whytitle="Sustainability"
                        whyp="We are committed to delivering unmatched craftsmanship and precision in every project we undertake."
                        />
                    </div>
               </div>
            </section>
        </main>
        <Footer />
    </> );
}
 
export default Home;