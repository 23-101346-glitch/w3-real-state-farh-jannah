import React from 'react';
import Navbar from '../components/farh/layout/nav';

import heroimg2 from './../assets/heroimg01.png'
import Searchbar from '../components/farh/layout/searchbar';

const Properties = () => {
    return ( <>
    <Navbar />

    <main>
{/* 1 */}
 <section>
                <div className="container hero">
                    <h1>
                Find your new <span>home</span> here.
            </h1>
                    <div className="heroimg1 heroimg2">
                        <img  src={heroimg2} alt="" />
                        <div></div>
                    </div>                    
                </div>
                <Searchbar />
            </section>
    </main>
    </> );
}
 
export default Properties;