import React from 'react';
import Navbar from '../Navbar/Navbar';
import Home from '../Navbar/Home/Home';
import Marquee from 'react-fast-marquee';

const Header = () => {
    return (
        <div>
            <Navbar></Navbar>
            <section className='bg-green-200 py-3'>
                <div className="flex items-center gap-5">
                    <p className="text-base-100 bg-green-800 px-12 py-2">Hot Line</p>
                   <Marquee className="flex gap-5" speed={50} pauseOnHover={true}>
                     <p className='text-green-800 text-3xl hover:text-red-500'>+911983738238</p>
                   </Marquee>
                </div>
            </section>
            <Home></Home>
        </div>
    );
};

export default Header;