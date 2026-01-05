import React, {useState} from 'react'
import doc1 from "../assets/doc1.png"
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import pen from "../assets/pen.png"




 const specializationsList = [
  "Cardiologist",
  "Dermatologist",
  "Neurologist",
  "Pediatrician",
  "Orthopedic",
  "Gynecologist",
  "Psychiatrist",
  "General Physician"
];

const ProfileEdit = () => {

  
 const navigate = useNavigate()

   const [data, setdata] = useState({
    Specialization: "",
    qualification: "",
    hospital: "",
    availableDays: "",
    experience: "",
    state: "",
    city: "",
    Phone: "",
    PostalCode: "",
    HouseNumber: "",
    availableTime: "",
    consultationFee:""

   });
//   const [experience, setExperience] = useState("");

const handleChange = (e) =>{
  setdata((prev) =>({
    ...prev,
    [e.target.name]: e.target.value
  }))
}


   const handleSubmit = async (e) =>{
    e.preventDefault()
   console.log("Form data being submitted:", data); 
   try {
     await axios.post("http://localhost:8000/Doctors/editprofile", data, {
      withCredentials: true
     })
     alert("updated succesfully")
    
    
   } catch (error) {
    console.log("profile eddit error:", error);
    
   }

   }

   


  return (

    //onSubmit={handleSubmit} 
     <form onSubmit={handleSubmit} className="p-6 border border-neutral-700 rounded-md w-[700px] h-auto mx-auto text-white">
      <h2 className="text-xl font-bold flex justify-center mb-4">Edit Profile</h2>

      <div className='flex items-center mr-6 gap-20'>
  <div className='relative w-40 h-40 bg-zinc-700 rounded-full overflow-hidden'>
    <img src={doc1} className='w-full h-full object-cover' alt="" />

    {/* Edit icon */}
  
  </div>
    <label htmlFor="fileInput" className='absolute ml-28 mt-28 bg-white p-1 rounded-full shadow-md cursor-pointer'>
      <img src={pen} alt="" className='w-7 h-7' />
    </label>
    
    <input type="file" id="fileInput" className="hidden" />
</div>


    
      <div className="mb-4 mt-4">
        <label className="block mb-1">Specialization</label>
        <select
        name='Specialization'
        
         
          onChange={handleChange}
          className="w-full p-2 rounded bg-transparent text-white border border-neutral-400"
        >
          <option
           value={data.Specialization}
           onChange={handleChange}
           className='bg-neutral-700'
          >Select Specialization</option>
          {specializationsList.map((spec, index) => (
            <option key={index} value={spec} className='bg-neutral-600'>
              {spec}
            </option>
          ))}
        </select>
      </div>
      <div className="mb-4">
        <label className="block mb-1">qualification</label>
       <input type="text"
       id='qualification'
       name='qualification'
       value={data.qualification} 
       onChange={handleChange}
       className='w-full rounded-md p-2 text-white bg-transparent border border-neutral-400' />
      </div>

      <div className="mb-4">
        <label className="block mb-1">hospital</label>
        <input type="text"
        id='hospital'
        name='hospital'
        value={data.hospital}
        onChange={handleChange}
         className='w-full rounded-md p-2 text-white  bg-transparent border border-neutral-400' />
      </div>


      <div className="mb-4">
        <label className="block mb-1">availableDays</label>
       <input type="text" 
       id='availableDays'
       name='availableDays'
       value={data.availableDays}
       onChange={handleChange}
       className='w-full rounded-md p-2 text-white  bg-transparent border border-neutral-400' />
      </div>

      <div className="mb-4">
        <label className="block mb-1">Experience (in years)</label>
        <input
          type="text"
          id='experience'
          name='experience'
           value={data.experience}
           onChange={handleChange}
          className="w-full p-2 rounded text-white  bg-transparent border border-neutral-400"
        />
      </div>
      <div className="mb-4">
        <label className="block mb-1">consultationFee</label>
        <input
          type="text"
          id='consultationFee'
          name='consultationFee'
           value={data.consultationFee}
           onChange={handleChange}
          className="w-full p-2 rounded text-white  bg-transparent border border-neutral-400"
        />
      </div>
      <div className="mb-4">
        <label className="block mb-1">availableTime</label>
        <input
          type="text"
          id='availableTime'
          name='availableTime'
           value={data.availableTime}
           onChange={handleChange}
          className="w-full p-2 rounded text-white  bg-transparent border border-neutral-400"
        />
      </div>
      <div className="mb-4">
        <label className="block mb-1">state</label>
        <input
          type="text"
          id='state'
          name='state'
           value={data.state}
           onChange={handleChange}
          className="w-full p-2 rounded text-white  bg-transparent border border-neutral-400"
        />
      </div>
      <div className="mb-4">
        <label className="block mb-1">city</label>
        <input
          type="text"
          id='city'
          name='city'
           value={data.city}
           onChange={handleChange}
          className="w-full p-2 rounded text-white  bg-transparent border border-neutral-400"
        />
      </div>
      <div className="mb-4">
        <label className="block mb-1">Phone</label>
        <input
          type="text"
          id='Phone'
          name='Phone'
           value={data.Phone}
           onChange={handleChange}
          className="w-full p-2 rounded text-white  bg-transparent border border-neutral-400"
        />
      </div>
      <div className="mb-4">
        <label className="block mb-1">PostalCode</label>
        <input
          type="text"
          id='PostalCode'
          name='PostalCode'
           value={data.PostalCode}
           onChange={handleChange}
          className="w-full p-2 rounded text-white  bg-transparent border border-neutral-400"
        />
      </div>
      <div className="mb-4">
        <label className="block mb-1">HouseNumber</label>
        <input
          type="text"
          id='HouseNumber'
          name='HouseNumber'
           value={data.HouseNumber}
           onChange={handleChange}
          className="w-full p-2 rounded text-white  bg-transparent border border-neutral-400"
        />
      </div>

      <button
        type="submit"
        className="bg-blue-600 hover:bg-gray-700 py-2 px-4 rounded cursor-pointer"
        navigate ={"/DoctorProfile"}
      >
        Update Profile
      </button>
    </form>
  )
}

export default ProfileEdit
