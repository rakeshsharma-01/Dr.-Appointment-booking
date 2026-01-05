
import { useState } from "react";
import axios from "axios";
import { Link, useParams } from "react-router-dom"; // Import useParams to get the dynamic ID from URL
import { useEffect } from "react";

// import { doctors } from "../assets/asset";
const DoctorDetail = () => {

  const [doctors, setdoctors] = useState([])


useEffect(() =>{
  const fetchDoctor = async() =>{
   try {
     const responce = await axios.post("http://localhost:8000/Doctors/api/doctors")
     setdoctors(responce.data)
    

   } catch (error) {
    console.log("doctor not fetch :", error);
    
   }
  }
  fetchDoctor()
},[])



  const { _id } = useParams(); // Get the doctor ID from the URL

  // Find the doctor using the ID (assuming the doctors array has unique IDs)
  const doctor = doctors.find((doc) => doc._id === _id);

  if (!doctor) {
    return <div className="text-white">Doctor not found</div>;
  }

  return (
    <div className="doctor-detail  md:flex gap-5 md:max-w-[1225px] md:ml-52 mt-14">
      <div className="bg-[#737373] md:bg-[#0f172a] rounded-xl mb-4 md:mb-0 md:w-72">
        <img src={doctor.avtar} alt={doctor.name} className="w-full h-[420px] rounded-md" />
      </div>
      <div className=" md:w-[800px] flex flex-col text-neutral-200 gap-5 py-5  border border-neutral-400 rounded-md ps-5 pt-4">
        <h1 className="text-3xl">{doctor.fullname}</h1>
        <p>
          Speciality: {doctor.Specialization}{" "} <br />
          <div className="mt-3 -ml-3">
          <span className="border-2 p-1 -my-5  px-3 rounded-full ms-3">
            {doctor.experience} years
          </span>
          </div>
        </p>

        <div>
          <h4 className="font-bold">About</h4>

          <p>{doctor.fullname} doctor is a beacon of hope, navigating the labyrinth of illness with unwavering determination. They possess a profound understanding of the human body, unraveling its mysteries with expertise. Beyond mere practitioners, they are guardians of life, wielding knowledge and compassion in equal measure.</p>

        <div className="max-w-xs md:max-w-4xl">
  <p className="text-base leading-relaxed sm:text-lg ">
    {doctor.about}
  </p>
</div>
        </div>

        <small>Appoinment Fee - ${doctor.consultationFee}</small>
        <Link to={`/doctor/doc2/Appointment/${doctor._id}`} className="px-8 py-3 w-60 mt-5 rounded-xl from-neutral-300 text-xl border-spacing-3  duration-300 border border-neutral-400">Book Appointment</Link>
      </div>
    </div>
  );
};

export default DoctorDetail;
