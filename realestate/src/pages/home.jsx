import React from 'react';
import './home.css'
import Navbar from '../components/farh/layout/nav';
import PTitle from '../components/farh/common/pagetitle';

const Home = () => {
    return ( <>
        <Navbar />
        <main>
            <section>
                <div className="container hero">
                    <h1>
                Your new <span>home</span> is with us.
            </h1>
                </div>
            </section>
        </main>
    </> );
}
 
export default Home;