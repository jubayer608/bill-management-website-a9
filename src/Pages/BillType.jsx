import React, { useEffect, useState } from 'react';

const BillType = ({ setSelectedType }) => {
    const [types, setTypes] = useState([]);

    useEffect(() => {
        fetch("/button.json")
            .then(res => res.json())
            .then(data => setTypes(data));
    }, []);

    return (
        <div className='space-x-2 flex-wrap gap-2 flex mx-auto justify-center items-center'>
            {types.map((type, index) => (
                <button
                    key={index}
                    onClick={() => setSelectedType(type.name)}
                    className="box-border relative z-30 inline-flex items-center justify-center w-auto px-8 py-3 overflow-hidden font-bold text-white transition-all duration-300 bg-indigo-600 rounded-md cursor-pointer group"
                >
                    <img className='w-9 mr-1' src={type.icon} alt="" />
                    {type.name}
                </button>
            ))}
        </div>
    );
};

export default BillType;
