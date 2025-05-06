import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import Navbar from '../Components/Navbar/Navbar';
import Footer from '../Components/Footer/Footer';
import BillDetailsCard from '../Components/BillDetailsCard/BillDetailsCard';

const BillsDetails = () => {
    const data = useLoaderData();
  const { id } = useParams();
  const [bills, setBills] = useState({});
    // console.log(data, id, news);

  useEffect(() => {
    const billsDetails = data.find((singleBills) => singleBills.id == id);
    setBills(billsDetails);
  }, [data, id]);
    return (
        <div>
            <header className='w-11/12 mx-auto'><Navbar></Navbar></header>

            <main className='w-11/12 mx-auto'>
            
            <BillDetailsCard bills={bills}>

            </BillDetailsCard>
            
            </main> 
            <footer><Footer></Footer></footer>
        </div>
    );
};

export default BillsDetails;