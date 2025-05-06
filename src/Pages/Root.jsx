import React from 'react';
import Navbar from '../Components/Navbar/Navbar';
import { Outlet, useNavigation } from 'react-router';
import HeroSec from '../Components/Hero/HeroSec';
import HeroT from '../Components/Hero/HeroT';
import HeroCard from '../Components/Hero/HeroCard';
import Hooo from '../Components/Hero/Hooo';
import HeroSection from '../Components/Hero/HeroSection';
import Footer from '../Components/Footer/Footer';
import Testimonials from '../Components/Hero/Testimonials';
import Loading from './Loading';
// import Hero from '../Components/Hero/Hero';
// import Hero from '../Components/Hero/HeroT';
// import HeroT from '../Components/Hero/HeroT';


const Root = () => {
    const{state}=useNavigation()
    return (
        <div>
            <header>
            <nav className='w-11/12 mx-auto'>
                <Navbar></Navbar>
                </nav>
                
            </header>
            <main>
            {state=="loading"? <Loading></Loading>:<Outlet></Outlet>}
            </main>
            <footer className='mt-20'>
                <Footer></Footer>
            </footer>
            
        </div>
    );
};

export default Root;