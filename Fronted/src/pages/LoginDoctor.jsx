import axios from 'axios'
import { linkWithCredential } from 'firebase/auth'
import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { setDoctorInfo } from '../redux/authSlice'

const LoginDoctor = () => {


  const dispatch = useDispatch()
const navigate = useNavigate()


const [formData, setFormData] = useState({
  email: "",
  password: ""
})


   const handleChange = (e) =>{
    setFormData((prev) =>({
      ...prev,
      [e.target.name] : e.target.value

    }))
   }



   const handlSubmit = async (e) =>{
    e.preventDefault()


    try {
      
      const res = await axios.post("http://localhost:8000/Doctors/logindr", formData, {
        withCredentials: true
      })
      const { AccessToken, doctor } = res.data.data;

       dispatch(setDoctorInfo(doctor));
       localStorage.setItem("token", AccessToken);


      alert("Doctor login successfully")
      navigate("/Doctorprofile")
   
   
    } catch (err) {
      console.log("Login failed:", err);
      
    }

   }

  return (
    <div className=' mt-10 flex justify-center items-center'>
      <div className='md:w-[400px] w-[360px] rounded-xl h-auto max-w-md bg-transparent border border-neutral-500 p-8 '>
        <h1 className='text-2xl font-bold text-neutral-400 hover:text-neutral-200 transition duration-200 cursor-pointer text-center'>Login</h1>
     <form onSubmit={handlSubmit} className='space-y-6'>
      <div className='space-y-1 text-sm bg-transparent'>
        <label htmlFor="email" className='block text-white'>email</label>
        <input
         type="text"
         id='email'
         name='email'
         placeholder='Type ypor email'
         value={formData.email}
         onChange={handleChange}
         className='w-full px-4 py-3 rounded-md border border-neutral-500 bg-transparent text-white focus:ring-1 focus:ring-sky-500 focus:outline-none'
         />
      </div>
      <div className='space-y-1 text-sm'>
        <label htmlFor="password" className='block text-white'>password</label>
        <input 
        type="text"
        id='password'
        name='password'
        value={formData.password}
        onChange={handleChange}
        placeholder='password'
        className='w-full  rounded-md px-4 py-3 border border-neutral-500 text-white focus:ring-1 focus:ring-sky-500 focus:outline-none bg-transparent'
        />
      </div>


         <div className='flex justify-center items-center px-3 py-2 bg-orange-200 rounded-xl '>
         <button className='from-neutral-50'>
          Login
         </button>
         </div>


      <div className='flex justify-center text-white'>
              <a href="">forgot password</a>
        </div>
          <p className="  text-center mt-10 sm:px-6 dark:text-white">Don't have an account? 
                  <Link
                    to="/registerdr"
                    className="bg-cyan-700 text-white px-4 py-2 rounded-xl hover:bg-indigo-300 duration-200 ml-2"
                  >
                    Sign Up
                  </Link>
                    
                </p>


        
     </form>
     </div>
     
    </div>
  )
}

export default LoginDoctor
