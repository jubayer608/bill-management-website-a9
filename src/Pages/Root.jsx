import React from 'react';
import Navbar from '../Components/Navbar/Navbar';
import { Outlet, useNavigation } from 'react-router';
import Footer from '../Components/Footer/Footer';
import Loading from '../Components/Loading/Loading';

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