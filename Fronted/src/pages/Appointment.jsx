  import React, { useState } from "react";
  import { Link, useParams } from "react-router-dom";
  // import { doctors } from "../assets/asset";
  import { useNavigate } from "react-router-dom";
  import { useDispatch } from "react-redux";
  import { useEffect } from "react";
  import {setDoctorInfo} from "../redux/authSlice"
  import axios from "axios";
  import { useSelector } from "react-redux";
 

  const Appointment = () => {

const user = JSON.parse(localStorage.getItem("user"));




  const dispatch = useDispatch()

  const [doctors, setdoctors] = useState([])

  useEffect(() =>{
    
  const fetchDoctor = async() =>{
    try {
      const res = await axios.post("http://localhost:8000/Doctors/api/doctors")
      setdoctors(res.data)
      
    } catch (error) {
      console.log("doctorsData not found:", res);
      
    }
  }

  fetchDoctor()
  },[])



    const { docId } = useParams();
    const doctor = doctors.find((doc) => doc._id === docId);

    const [formData, setFormData] = useState({
      name: "",
      email: "",
      date: "",
      time: "",
      reason: "",
       doctorId:docId
    });

    const handleChange = (e) => {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit =async (e) => {
      e.preventDefault();
      // console.log("Appointment Booked:", formData, "For:", doctor.name);
      

      
      alert(`Appointment booked with ${doctor.name}`);
      setFormData({ name: "", email: "", date: "", time: "", reason: "" });

      
    };

    if (!doctor) {
      return <p className="text-center mt-10 text-red-500">Doctor not found</p>;
    }

    

    return (
      <div className="w-[500px] mx-auto mt-10 p-6 border border-neutral-500 rounded-xl shadow">
        <div className="text-center mb-4">
          <img
            src={doctor.avtar}
            alt={doctor.fullname}
            className="w-40 h-36 mx-auto rounded-full mb-2"
          />
          <h2 className="text-2xl text-neutral-200 font-bold">{doctor.fullname}</h2>
          
          <p className="text-neutral-200">{doctor.Specialization}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 flex-col flex justify-center items-center">
          <input
            name="name"
            type="text"
            placeholder="Your name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-[440px] bg-transparent border px-4 py-2 rounded"
          />
          <input
            name="email"
            type="email"
            placeholder="Your email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-[440px] text-white bg-transparent border px-4 py-2 rounded"
          />
          <input
            name="date"
            type="date"
            value={formData.date}
            onChange={handleChange}
            required
            className="w-[440px] text-white bg-transparent border px-4 py-2 rounded"
          />
          <input
            name="time"
            type="time"
            value={formData.time}
            onChange={handleChange}
            required
            className="w-[440px] text-white bg-transparent border px-4 py-2 rounded"
          />
          <textarea
            name="reason"
            placeholder="Reason for appointment"
            value={formData.reason}
            onChange={handleChange}
            required
            className="w-[440px] text-white bg-transparent border px-4 mb-6 py-2 rounded"
          ></textarea>
          
        </form>
        <div className="md:w-[440px] ml-1 flex justify-center items-center bg-[#e5e5e5] rounded-xl mt-6 px-3 py-4 transition duration-500 text-[#09090b] hover:text-neutral-200 hover:bg-[#09090b]">
        <Link to={`/payment/${doctor._id}`}
         state={{ formData }}   // state ek object hai
        className=" font-bold ">
        Book Appointment & Proceed to Payment
  </Link>


          </div>
      </div>
    );
  };

  export default Appointment;



  //w-60 bg-blue-600 rounded-xl ml-44 px-3 py-3 text-white hover:bg-blue-700