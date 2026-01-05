import React from 'react'
// import { doctors } from '../assets/asset'
import { Link } from 'react-router-dom'
import { useEffect, useState } from "react";
import axios from "axios";



const TopDoctors = () => {
  const [doctors, setDoctors] = useState([]); // initially empty array
  const [loading, setLoading] = useState(true);


    useEffect(() => {
    // Backend se doctors fetch karna
    const fetchDoctors = async () => {
      try {
        const response = await axios.post("http://localhost:8000/Doctors/api/doctors"); 
        setDoctors(response.data); // data ko state me set karna
        setLoading(false);
      } catch (error) {
        console.error("Error fetching doctors:", error);
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  if (loading) {
    return <p className="text-white text-lg">Loading doctors...</p>;
  }



  return (
    <div className='flex flex-col items-center gap-4 my-16 md:max-w-[1220px] md:ml-40 text-gray-900 md:mx-10'
    >
      <h1 className='text-3xl text-white font-medium'>Top Doctors to Book</h1>
      <p className='sm:w-1/3 text-white text-center text-sm'>Simply browse through our extensive list of trusted doctors.</p>
      <div className="w-full grid grid-cols-auto gap-4 pt-5 gap-y-6 px-3 sm:px-0"
      >
             {doctors.slice(0, 10).map((item, index) => (
               <Link
                 to={`/doctor/${item._id}`} // Dynamic route based on doctor id
                 key={index}
                 className="border ml-14 md:ml-0 border-neutral-400 w-[260px] h-[360px] md:w-full md:h-full rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500"
               >
                 <div className=''>
                   <img className="bg-transparent w-60 h-60 " src={item.avtar} alt=""
                   
                    />
                    <div className='w-full h-px bg-neutral-600 mt-1'></div>
                   <div className="p-4">
                     <div className="flex items-center gap-2 text-sm text-center text-green-500">
                       <p className="w-2 h-2 bg-green-500 rounded-full"></p>
                       <p>Available</p>
                     </div>
                     <p className="text-white text-lg  font-medium">{item.fullname}</p>
                     <p className="text-white text-sm">{item.Specialization}</p>
                   </div>
                 </div>
               </Link>
             ))}
           </div>
      <Link to="/AllDoctors">
      <button className=' relative transition duration-500 w-56 border border-neutral-500 text-neutral-400 font-bold  px-12 py-3 rounded-xl hover:bg-slate-600 hover:text-cyan-500 mt-10'>
        <div className='w-full absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#dc2626] to-transparent'></div>
        more</button>
      </Link>
    </div>
  )
}

export default TopDoctors



