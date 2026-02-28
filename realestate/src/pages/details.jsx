    import React from 'react';
import './details.css'

import b1 from '../assets/photooneslide.png'
import b2 from '../assets/photoslide2.png'
import b3 from '../assets/photoslide3.png'
import b4 from '../assets/photoslide4.png'
import b5 from '../assets/photoslide5.png'
import b6 from '../assets/photoslide6.png'
import propertyimg1 from "./../assets/cardimg01.jpg"
import propertyimg2 from "./../assets/cardimg02.jpg"
import propertyimg3 from "./../assets/cardimg03.jpg"
import arrow1 from './../assets/arrow.svg'

import Navbar from '../components/farh/layout/nav';
import Swipe from '../components/janna/common/swipe';
import Photoslide from '../components/janna/common/photoslide';
import Propertiydes from '../components/janna/common/propertiydes';
import Footer from '../components/janna/layout/footer'
import Button1 from '../components/farh/common/button'
import Property from '../components/farh/common/property';
import SecHead from '../components/farh/layout/secHeading';

const Details = () => {
    return ( <>

     <Navbar />
     <main>
        <section className='s1product '>
            <div className='pdiv1 floatIn'>
                <Swipe swipe="swipediv" />
                <h2 className='bname'>The Larkin at The Oaks</h2>
                <div className='pricedivv'>
                    <h2 className='pricetext'>price</h2>
                    <h3 className='pricep'>5,800,000 EGP</h3>
                </div>
              
            </div>
              <div className='photosslidediv'>
                    <Photoslide 
                    selectedphoto="photoselected"
                    img11={b1}
                    />
                     <Photoslide 
                    selectedphoto="photoss"
                    img11={b2}
                    />
                     <Photoslide 
                    selectedphoto="photoss"
                    img11={b3}
                    />
                     <Photoslide 
                    selectedphoto="photoss"
                    img11={b4}
                    />
                     <Photoslide 
                    selectedphoto="photoss"
                    img11={b5}
                    />
                     <Photoslide 
                    selectedphoto="photoss"
                    img11={b6}
                    />
                </div>
        </section>
        <section>
           <div className='iframediv'>
            
           </div>
        </section>
        <section>
            <div className='propertydes'>
                <Propertiydes 
                />
            </div>
        </section>
         <section>
               <div className='whychooseussec'>
                 <div className="container ">
                    <SecHead style3='secHeading1' title='Featured Developments' sub1="Curated Selection" sub2="Explore handpicked residential and commercial projects across Egypt." />   
                </div>
                <div className='whychooseusdiv1 moveIn scrollAnimate'>
                    {/* 1 */}
                        <Property
                        img={propertyimg1} 
                        location="New Cairo" 
                        title="Palm Hills New Cairo" 
                        price="3,500,000" 
                        statustype="status1" 
                        statustxt="Ready to Move" 
                        />
                        {/* 2 */}
                        <Property 
                        img={propertyimg2} 
                        location="Sheikh Zayed" 
                        title="Zed West Residence" 
                        price="4,200,000" 
                        statustype="status2" 
                        statustxt="Under Construction" 
                        />

                        {/* 3 */}
                        <Property 
                        img={propertyimg3} 
                        location="6th of October" 
                        title="Mountain View iCity" 
                        price="2,850,000" 
                        />
                    </div>
                    <Button1 className="heroBtn" style2="btn1"  cta="Start Exploring" icon={arrow1} />

               </div>
            </section>
        </main>
        <Footer />
    
    </> );
}
 
 
export default Details;