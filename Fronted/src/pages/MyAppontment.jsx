import axios from 'axios'
import React, { useState, useEffect } from 'react'

const MyAppontment = () => {
  const [appointments, setAppointments] = useState([])  
  const token = localStorage.getItem("token")

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const res = await axios.get("http://localhost:8000/users/appointment", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        console.log("Appointments fetched:", res.data)
        setAppointments(res.data.appointments)   
      } catch (error) {
        console.error("Appointment not fetch:", error.response?.data || error.message)
      }
    }
    fetchAppointments()
  }, [token])

  if (!appointments ) {
    return (
      <div className="flex justify-center items-center h-screen text-white">
        No appointments found.
      </div>
    )
  }

  return (

    <>
    <h2 className="relative flex justify-center items-center mt-8 text-3xl text-indigo-600 font-semibold ">
  Book Doctors Details
  <div className="absolute bottom-0 w-72 h-[1px] bg-gradient-to-r from-transparent -ml-2 via-sky-500 to-transparent rounded-full"></div>
</h2>

<div className="w-full h-auto md:max-w-[1150px] border border-neutral-700 rounded-2xl md:ml-[190px] mt-12 p-6 bg-neutral-900 shadow-xl">
  {appointments.map((appt) => (
    <div
      key={appt._id}
      className="flex flex-col md:flex-row items-center md:items-start gap-8 border-b border-neutral-700 pb-8 mb-8 last:border-0 last:pb-0 last:mb-0"
    >
      {/* Doctor Image */}
      <div className="flex-shrink-0 ">
        <img
          src={appt.doctor?.avtar}
          alt={appt.doctor?.fullname}
          className="w-[220px] h-[260px] object-cover rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Doctor Details */}
      <div className="flex flex-col gap-3 text-neutral-200 w-[400px] ml-6">
        <h3 className="text-2xl font-bold text-sky-400">
          Dr. {appt.doctor?.fullname}
        </h3>
        <p className="text-lg font-medium">🏥 {appt.doctor?.hospital}</p>
        <p className="text-sm text-neutral-400">
          Specialization: {appt.doctor?.Specialization}
        </p>
        <p className="text-sm text-neutral-400">
          Consultation Fee: <span className="text-sky-300 font-semibold">₹{appt.doctor?.consultationFee}</span>
        </p>
        <p className="text-sm text-neutral-400">
          ⏰ Time: <span className="font-medium">{appt.time}</span>
        </p>
        <p className="text-sm text-neutral-400">
          📅 Date:{" "}
          <span className="font-medium">
            {new Date(appt.date).toLocaleDateString()}
          </span>
        </p>
        
      </div>
      <div>
       <p className=' text-xl text-teal-400'>About Dr. {appt.doctor?.fullname} :-</p>
       <p className='text-neutral-100 mt-3 '>

        Dr. <span className='text-[#3b82f6]'>{appt.doctor?.fullname}</span>  is a highly skilled and compassionate specialist with <br /> years of experience in <span className='text-sky-600'> {appt.doctor?.Specialization}</span> . Known for providing patient-centered care, Dr.  {appt.doctor?.fullname} combines modern medical <br /> practices with a holistic approach to treatment. Associated with <span className='text-[#e879f9]'> {appt.doctor?.hospital} </span> , <br /> the doctor  is dedicated to offering accurate diagnosis, effective treatment, and continuous support. Patients appreciate <br /> the friendly consultation style, professional expertise, and commitment to ensuring their overall well-being and recovery.
      </p>
      </div>
     
    </div>
  ))}
</div>

    </>
  )
}

export default MyAppontment




