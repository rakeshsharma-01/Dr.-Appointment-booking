// src/pages/DoctorList.jsx

import { Link, useParams } from "react-router-dom";
import { doctors } from "../assets/asset";
import Appointment from "./Appointment";

const DoctorList = () => {
  const { speciality } = useParams(); // URL se speciality uthayenge

  // Filter karein sirf usi speciality ke doctors
  const filteredDoctors = doctors.filter(
    (doc) => doc.speciality.toLowerCase() === speciality.toLowerCase()
  );

  return (
    <div className="p-4 md:max-w-[1225px] md:ml-40 flex-col ">
      <h2 className="text-xl font-bold text-neutral-400 ml-[90px] md:ml-[500px] mt-4  capitalize">
        {speciality} Doctors
        <div className="w-full -ml-[45px] md:-ml-[250px] inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-blue-600 to-transparent"></div>
      </h2>

      {filteredDoctors.length > 0 ? (
        <ul className="space-y-2 cursor-pointer scale-105 md:ml-44 mt-16   rounded-sm md:flex  items-center gap-7">
          {filteredDoctors.map((doc) => (
            <li key={doc.id} className="p-2 rounded-md   bg-gradient-to-b from-[#141e30] to-[#243b55] ">
                <p className="text-xl ml-[75px] md:ml-0 text-neutral-200  font-serif">{doc.name}</p>
              
                <div className="flex flex-col items-center text-center">
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="w-28 h-28 rounded-full object-cover mb-4 border-4 border-purple-200"
                />
                <h3 className="text-xl font-semibold text-neutral-200">{doc.name}</h3>
                <p className="text-sm text-neutral-200 capitalize mt-1">{doc.speciality}</p>
                <p className="text-sm text-neutral-200 mt-2">🎓 Degree: {doc.degree}</p>
                <p className="text-sm text-neutral-200">💸 Fees: ₹{doc.fees}</p>
                 
                <Link to={`/Appointment/${doc._id}`} className="mt-5 bg-purple-600 hover:bg-purple-700 text-white text-sm px-6 py-2 rounded-full transition-all">
                  Book Appointment
                </Link >
              </div>
              
            </li>
          ))}
        </ul>
      ) : (
        <p>No doctors found.</p>
      )}
    </div>
  );
};

export default DoctorList;
