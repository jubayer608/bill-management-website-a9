import React from 'react';
import HeroCard from '../Components/Hero/HeroCard';
import HeroSection from '../Components/Hero/HeroSection';
import Hooo from '../Components/Hero/Hooo';
import Testimonials from '../Components/Hero/Testimonials';
const Home = () => {
    return (
        <div>
            <div>
                  {/* <Hero></Hero> */}
                  {/* <HeroT></HeroT> */}
                  <HeroCard></HeroCard>
                  <div className='w-11/12 mx-auto my-16'>
                  {/* <HeroSec></HeroSec> */}
                  <HeroSection></HeroSection>
                  </div>
                  
                  <div className='w-11/12 mx-auto my-16'>
                  <Hooo></Hooo>
                  </div>
                  <div className='my-12 w-11/12 mx-auto'>
        <Testimonials></Testimonials>
                  </div>
                
                </div>
        </div>
    );
};

export default Home;