import React, { useState } from 'react'
import { Await, Link, Navigate } from 'react-router-dom'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import LoginDoctor from './LoginDoctor'

const Registerdr = () => {

  const navigate = useNavigate()

    const [formData, setFormData] = useState({
      fullname: "",
      email: "",
      password: "",
      avtar: ""

    })

    const handleSubmit = async (e) =>{
      e.preventDefault();

      const data = new FormData()
       data.append("fullname", formData.fullname);
  data.append("email", formData.email);
  data.append("password", formData.password);
  data.append("avtar", formData.avtar); // file append
  

     try {
    const res = await axios.post(
      'http://localhost:8000/Doctors/registerdr',
      data,
    
    );
    console.log('User registered:', res.data);
    alert(`Registration Successful`);
    navigate("/LoginDoctor");
  } catch (err) {
    console.error('Error registering:', err.response?.data || err.message);
  }

    }
   const handleChange = (e) => {
  if (e.target.type === "file") {
    console.log("Selected file:", e.target.files[0]); // check file
    setFormData((prev) =>({
      ...prev,
      [e.target.name] : e.target.files && e.target.files.length > 0 ? e.target.files[0] : null
    }))
  } else {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  }
};


  return (
    <div className='flex justify-center'>
     <div className=' md:w-[400px] md:h-[560px] w-[360px] mt-5 h-[570px] flex flex-col justify-center items-center border border-neutral-500 rounded-lg'>
      <h1 className='text-neutral-500 hover:text-neutral-200 cursor-pointer transition duration-200 font-bold mb-5 text-2xl'>Register</h1>
      <form onSubmit={handleSubmit} className='space-y-6'>
        <div className='space-y-1 text-sm'>
          <label htmlFor="fullname" className='block font-extralight text-white'>fullname</label>
          <input 
          type="text"
          name='fullname'
          id='fullname'
          value={formData.fullname}
          onChange={handleChange}
          placeholder='enter your name'
          className='w-full px-4 py-3 text-white rounded-xl bg-transparent border border-neutral-400 focus:ring-1 focus:ring-sky-500 focus:outline-none'
           />
        </div>
        <div className='space-y-1 text-sm'>
          <label htmlFor="email" className='text-white'>type your email</label>
          <input
           type="text"
           name='email'
           id='email'
           placeholder='enter your email'
           value={formData.email} 
           onChange={handleChange}
           className='w-full  px-4 text-white py-3 rounded-xl bg-transparent border border-neutral-400 focus:ring-1 focus:ring-sky-500 focus:outline-none' />
        </div>
        <div className='space-y-1 text-sm'>
          <label htmlFor="password" className=' text-white'>password</label>
          <input 
          type="text"
          name='password'
          id='password'
          value={formData.password}
          onChange={handleChange}
          placeholder='password' 
          className='w-full px-4 py-3 text-white rounded-xl bg-transparent border border-neutral-400 focus:ring-1 focus:ring-sky-500 focus:outline-none' />
        </div>
        
        <div>
          <input type="file" 
          name='avtar'
          accept="image/*"
          onChange={handleChange}
          className='text-white'
          />
        </div>
        
        <button type='submit' className=' block text-center w-full px-4 py-2 rounded-xl border border-neutral-700 text-neutral-300 hover:border-neutral-200 transition duration-200 cursor-pointer'>
          Sign Up
        </button>
        
        <p className='text-center text-white font-serif sm:px-6 py-1'>Already have an account</p>
        <Link className='bg-gray-400 px-4 py-1 rounded-xl flex justify-center items-center w-auto 'to="/LoginDoctor">Login</Link>
      </form>
     </div>
    </div>
  )
}

export default Registerdr
