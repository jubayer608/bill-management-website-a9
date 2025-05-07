import React, { useState } from "react";
import BillType from "./BillType";
import { useLoaderData, useParams } from "react-router";
import BillCard from "../Components/BillCard/BillCard";

const Bills = () => {
  const { id } = useParams(); //string
  const data = useLoaderData();
  const paidBills = JSON.parse(localStorage.getItem('paidBills')) || [];

  const updatedData = data.map(bill => ({
    ...bill,
    paid: paidBills.includes(bill.id),
  }));


  const [selectedType, setSelectedType] = useState("All");
  const filteredBills =
    selectedType === "All"
      ? updatedData
      : updatedData.filter(
          (bills) =>
            bills.bill_type.toLowerCase() === selectedType.toLowerCase()
        );

  return (
    <>
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mt-8 text-center">
        Please Select a Bill Type
      </h1>
      <div className="w-11/12 mx-auto my-12">
        <BillType setSelectedType={setSelectedType}></BillType>
      </div>
      <div className="w-11/12 min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900  py-10 px-4 mx-auto my-12">
        <h1 className="text-3xl font-bold text-center text-white mb-6">
          My Bills
        </h1>
        {filteredBills.map((bills) => (
          <BillCard key={bills.id} bills={bills}></BillCard>
        ))}
      </div>
    </>
  );
};

export default Bills;
