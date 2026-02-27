    import React from 'react';
import './details.css'
import Navbar from '../components/farh/layout/nav';
import Swipe from '../components/janna/common/swipe';
import Photoslide from '../components/janna/common/photoslide';
import b1 from '../assets/photooneslide.png'
import b2 from '../assets/photoslide2.png'
import b3 from '../assets/photoslide3.png'
import b4 from '../assets/photoslide4.png'
import b5 from '../assets/photoslide5.png'
import b6 from '../assets/photoslide6.png'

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
     </main>
    </> );
}
 
 
export default Details;