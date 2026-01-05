import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullname: '',
    email: '',
    password: '',
    avtar: ""
    
  });
  

  const handleChange = (e) => {
   if (e.target.type === "file") {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.files && e.target.files.length > 0 ? e.target.files[0] : null
    }));
  } else {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  }
  };
  

  const handleSubmit = async (e) => {
    e.preventDefault();

      const data = new FormData();
  data.append("fullname", formData.fullname);
  data.append("email", formData.email);
  data.append("password", formData.password);
  data.append("avtar", formData.avtar); // file append
  
      try {
    const res = await axios.post(
      'http://localhost:8000/users/register', 
        data
      
     
    );
    console.log('User registered:', res.data);
    alert(`Registration Successful`);
    navigate("/login");
  } catch (err) {
    console.error('Error registering:', err.response?.data || err.message);
  }

  };
  
  return (
    <div className='flex justify-center items-center mt-6 h-auto'>
      
    <div className="md:w-[400px] w-[360px] flex flex-col justify-center items-center border mt-1 md:mt-1  pt-4 border-neutral-500 rounded-lg">
      
      <h1 className="text-2xl font-bold mb-5 text-neutral-300 text-center">Register</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
       
        
        <div className="space-y-1 text-sm">
          <label htmlFor="fullname" className="block text-neutral-300">FULL NAME</label>
          <input
            type="text"
            name="fullname"
            id="fullname"
            placeholder="Enter Your Full Name"
            value={formData.fullname}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl text-neutral-100 border border-neutral-600 bg-transparent focus:ring-2 focus:ring-sky-500 focus:outline-none"
          />
        </div>
        <div className="space-y-1 text-sm">
          <label htmlFor="email" className="block text-neutral-300">Email</label>
          <input
            type="email"
            name="email"
            id="email"
            placeholder="Type Your Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl text-neutral-100 bg-transparent border border-neutral-600 focus:ring-2 focus:ring-sky-500 focus:outline-none"
          />
        </div>
        <div className="space-y-1 text-sm">
          <label htmlFor="password" className="block text-neutral-300">Password</label>
          <input
            type="password"
            name="password"
            id="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full px-4 py-3 text-neutral-100 rounded-xl bg-transparent border border-neutral-600  focus:ring-2 focus:ring-sky-500 focus:outline-none"
          />
        </div>
        <div>
          <input type="file"
          name='avtar'
          onChange={handleChange}
          
          />
        </div>
        <button
          type="submit"
          className="block w-full px-2 py-2 text-center rounded-xl border border-neutral-500 text-neutral-500 hover:text-neutral-200 transition duration-200 font-bold"
        >
          Sign Up
        </button>
        <p className="text-center sm:px-6 text-xl font-serif text-white">
          Already have an account?
          <div className='md:mr-10'>
          <Link
            to="/Login"
            className="bg-gray-500 block my-5 w-[200px] ml-14 text-white text-md px-4 py-1  rounded-xl bg-transparent border border-neutral-700"
          >
            Login hare
          </Link>
          </div>
        </p>
      </form>
    </div>
    </div>
  );
}

export default Register;
