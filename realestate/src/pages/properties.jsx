import React from 'react';
import Navbar from '../components/farh/layout/nav';
import Property from '../components/farh/common/property';

import heroimg2 from './../assets/heroimg01.png'
import Searchbar from '../components/farh/layout/searchbar';
import propertyimg1 from "./../assets/propertyimg.jpg"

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
            <section>
                <div className="container">
                    <div className='whychooseusdiv1'>
                    {/* 1 */}
                       <Property img={propertyimg1} location="Downtown" title="Palm Hills Residences" price="3,500,000" statustype="status1" statustxt="Ready" />
                    {/* 2 */}
                    <Property img={propertyimg1} location="Downtown" title="Palm Hills Residences" price="3,500,000" />
                    {/* 3 */}
                    <Property img={propertyimg1} location="Downtown" title="Palm Hills Residences" price="3,500,000" />
                    {/* 4 */}
                    <Property img={propertyimg1} location="Downtown" title="Palm Hills Residences" price="3,500,000" />
                    {/* 5 */}
                    <Property img={propertyimg1} location="Downtown" title="Palm Hills Residences" price="3,500,000" />
                    {/* 6 */}
                    <Property img={propertyimg1} location="Downtown" title="Palm Hills Residences" price="3,500,000" />
                    </div>
                </div>
            </section>
    </main>
    </> );
}
 
export default Properties;