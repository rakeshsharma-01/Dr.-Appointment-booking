import React, { useEffect, useState } from 'react'
 import doc1 from "../assets/doc1.png"
import axios from 'axios'
import { ApiError } from '../../../Backend/src/utils/ApiError'
import { useNavigate } from 'react-router-dom'

const Doctorprofile = () => {

 const navigate = useNavigate()
  const [doctor, setdoctor] = useState("")


  useEffect( () =>{

   const fetchDoctor = async() =>{
    try {
      const res = await axios.get("http://localhost:8000/Doctors/meDr", {
        withCredentials: true,
      })
      setdoctor(res.data)
    } catch (error) {
      console.log("Error fatching doctor:",  error);
      
    }
   }
   fetchDoctor();

  }, []);

  if (!doctor) {
    return <div className='text-white'>Loding doctor Profile</div>
  }


  return (
    <div className='md:max-w-[1150px] h-auto border border-neutral-400 md:ml-[185px] mt-5'>
    <div className=' gap-14  flex flex-row '>
      

      
     
        <div className='flex flex-col justify-center items-start p-8 gap-7'>
        <img src={doctor.avtar} alt="" className=' w-[250px] h-[250px] rounded-full bg-black ' />

        <div className='text-white  justify-center items-start mt-4 -mx-5 border rounded-md border-neutral-600 shadow-2xl w-[350px] px-4 h-24 pt-2 flex-col text-md'>

          <p className=''><strong>fullname : </strong>  {doctor.fullname }</p>
          <p><strong>email : </strong>  {doctor.email }</p>
           <p><strong>Account Created : </strong> {new Date(doctor.createdAt).toLocaleString()}</p>
        </div>
        </div>
       <div className='w-px h-[500px] mt-5  bg-neutral-600'></div>
       
      <div className=' w-[720px] h-[500px] flex flex-row'>


        <div className='flex flex-col justify-center items-start px-4 gap-8 mt-5'>
        <p className='border border-neutral-400 rounded-md text-neutral-50 px-2 py-2'><strong>Specialization : </strong>{doctor.Specialization}</p>
        <p className='border border-neutral-400 rounded-md text-neutral-50 px-2 py-2'><strong>experience :</strong>{doctor.experience}</p>
        <p className='border border-neutral-400 rounded-md text-neutral-50 px-2 py-2'><strong>qualification : </strong>{doctor.qualification}</p>
        <p className='border border-neutral-400 rounded-md text-neutral-50 px-2 py-2'><strong>hospital : </strong>{doctor.hospital}</p>
        <p className='border border-neutral-400 rounded-md text-neutral-50 px-2 py-2'><strong>availableDays : </strong>{doctor.availableDays}</p>
        <p className='border border-neutral-400 rounded-md text-neutral-50 px-2 py-2'><strong>email : </strong>{doctor.email}</p>
        </div>
        <div className='flex flex-col justify-center items-start px-4 gap-8 mt-5'>
        <p className='border border-neutral-400 rounded-md text-neutral-50 px-2 py-2'><strong>consultationFee : </strong>{doctor.consultationFee}</p>
        <p className='border border-neutral-400 rounded-md text-neutral-50 px-2 py-2'><strong>state :</strong>{doctor.state}</p>
        <p className='border border-neutral-400 rounded-md text-neutral-50 px-2 py-2'><strong>city : </strong>{doctor.city}</p>
        <p className='border border-neutral-400 rounded-md text-neutral-50 px-2 py-2'><strong>Phone : </strong>{doctor.Phone}</p>
        <p className='border border-neutral-400 rounded-md text-neutral-50 px-2 py-2'><strong>PostalCode : </strong>{doctor.PostalCode}</p>
        <p className='border border-neutral-400 rounded-md text-neutral-50 px-2 py-2'><strong>availableTime : </strong>{doctor.availableTime}</p>
        </div>

      </div>
       

    
    </div>
     <button
            onClick={() => navigate("/ProfileEdit")}
            className=" ml-3 border mb-7 w-[350px] border-neutral-200 text-white px-6 py-2 rounded-md "
          >
            Edit Profile
          </button>
    
    </div>
  )
}

export default Doctorprofile




















































// import React from "react";
// import { useSelector } from "react-redux";

// import axios from "axios";
// import { useDispatch } from "react-redux";
// import { LogoutDr } from "../redux/authSlice";
// import { useNavigate } from "react-router-dom";

// const DoctorProfile = () => {
//   const dispatch = useDispatch()
//   const navigate = useNavigate()
//   const doctor = useSelector((state) => state.auth.doctorinfo);

//   if (!doctor) return <div>Loading...</div>;

// const handleLogout = async () =>{

//   try {
//      await axios.post('http://localhost:8000/Doctors/logoutDr',{
//      withCredentials: true,
//     });
//     dispatch(LogoutDr())
//     alert("Doctor Logout Successful")
//     navigate("/LoginDoctor")
//   } catch (error) {
//     console.log("Logout error:", error);
    
//   }
// }   
   

//   return (
//     <div className="p-4 flex justify-center gap-5 items-center   bg-slate-800 w-full h-[700px] mt-6">
//       <div className=" w-[600px] mb-28 h-[500px] px-8 py-6  bg-slate-700 rounded-xl shadow-2xl flex justify-center items-center flex-col">
//       <h2 className="text-xl mr-14 text-white font-bold"> <span className="">name:  </span> {doctor.fullname}</h2>
//       <p className="text-white">Email: {doctor.email}</p>
//         <button
//          className="px-3 py-3 mt-10 mr-11 bg-zinc-500 rounded-xl"
//          onClick={() =>{navigate("/ProfileEdit")}}
//          >Edit Profile</button>
//      </div>
      
//       <button 
//        onClick={handleLogout}
//        className="px-6 py-3 mt-[600px]  rounded-lg bg-gray-500 text-white font-bold"
//        >Logout</button>
      
     
//       <div className="mb-28">
//       <img src={doc1} alt="" />
//       </div>
       
//     </div>
//   );
// };

// export default DoctorProfile;
