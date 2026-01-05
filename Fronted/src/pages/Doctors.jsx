import React from "react";
import { Link } from "react-router-dom"; // Import Link for routing
import { useEffect, useState } from "react";
import axios from "axios";

const Doctors = () => {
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
    <div className="flex flex-col items-center gap-4 md:max-w-[1220px] md:ml-40 my-16 text-gray-900 md:mx-10">
      <h1 className="text-3xl text-white font-medium">Top Doctors to Book</h1>
      <p className="sm:w-1/3 text-center text-white text-sm">
        Simply browse through our extensive list of trusted doctors.
      </p>
      <div className="w-full grid  grid-cols-auto gap-4 pt-5 gap-y-6 px-3 sm:px-0">
        {doctors.slice(0, 10).map((item, index) => (
          <Link
            to={`/doctor/${item._id}`} // Dynamic route based on doctor id
            key={index}
            className="border  h-[335px] border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500"
          >
            <div className="">
              <img className="bg-blue-50 w-60 h-60" src={item.avtar} alt="" />
              <div className="p-4">
                <div className="flex items-center gap-2 text-sm text-center text-green-500">
                  <p className="w-2 h-2 bg-green-500 rounded-full"></p>
                  <p>Available</p>
                </div>
                <p className=" text-lg text-white font-medium">{item.fullname}</p>
                <p className="text-white text-sm">{item.Specialization}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>



        {/* <div className="w-full grid grid-cols-auto gap-4 pt-5 gap-y-6 px-3 sm:px-0"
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
                 </div> */}
      
      <button className="bg-blue-50 text-gray-600 px-12 py-3 rounded-full mt-10  hover:scale-110 bg-  + transition-all duration-500">
        more
      </button>
    </div>
  );
};

export default Doctors;
