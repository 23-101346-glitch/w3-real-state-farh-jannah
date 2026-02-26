import React from 'react';
import './home.css'
import Navbar from '../components/farh/layout/nav';

import heroimg1 from './../assets/heroimg02.png'
import Stat from './herofloat';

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
                </div>
            </section>
        </main>
    </> );
}
 
export default Home;