
import React, { useState } from 'react';
import heroImg from "../assets/header_img.png";
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useDispatch } from 'react-redux'; 
import { setUser } from '../redux/authSlice'; 
import google from "../assets/google.png"
import { FaGoogle, FaFacebook } from "react-icons/fa";
import { auth, provider, signInWithPopup } from "../firebase/fireauth";

const Login = () => {


   const loginWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, provider);
    const token = await result.user.getIdToken();

    const res = await axios.post("http://localhost:8000/users/firebase-login", {
      token,
    });

    localStorage.setItem("token", res.data.token);
    dispatch(setUser(res.data.user)); 
    alert(`Welcome, ${res.data.user.name}`);
    navigate("/");
  } catch (err) {
    console.error("Login failed", err);
    alert("Google login failed!");
  }
};  


  const dispatch = useDispatch();
  
  const navigate = useNavigate();

  const [formData, setformData] = useState({
    email: "",
    password: ""
  });

  const handlechange = (e) => {
    setformData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:8000/users/login', formData, {
        withCredentials: true
      });
      
      
      
      const { AccessToken, user } = res.data.data;
      
      localStorage.setItem("token", AccessToken);
      dispatch(setUser(user)); 
      
      console.log("✅ User set in Redux:", user); 
      

      alert("User login successful");
      navigate("/MyProfile");
    } catch (err) {
      console.log("Login failed:", err);
    }


  };
  

  return (
    <div className='flex justify-center items-center'>
      <div className="md:w-[400px] w-[360px] mt-7 max-w-md p-8 space-y-3 rounded-xl border border-neutral-600 ">
        <h1 className="text-2xl font-bold text-center text-neutral-400">Login</h1>
        <form noValidate onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-1 text-sm">
            <label htmlFor="email" className="block text-neutral-400">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handlechange}
              id="email"
              placeholder="Type your email"
              className="w-full px-4 py-3 bg-transparent text-neutral-100 border border-neutral-500 rounded-xl placeholder:text-neutral-300 focus:ring-1 focus:ring-sky-500 focus:outline-none"
            />
          </div>
          <div className="space-y-1 text-sm">
            <label htmlFor="password" className="block text-neutral-400">Password</label>
            <input
              type="password"
              name="password"
              id="password"
              placeholder="Password"
              value={formData.password}
              onChange={handlechange}
              className="w-full px-4 py-3 text-neutral-200 rounded-xl border border-neutral-500 focus:ring-1 focus:ring-sky-500 focus:outline-none bg-transparent"
            />
            <div className="flex justify-end text-xs font-bold text-neutral-300">
              <a href="#" className='mt-3'>Forgot Password?</a>
            </div>
          </div>
          <button className="block w-full px-3 py-2 text-center rounded-xl border border-neutral-500 text-neutral-200 font-bold">Sign in</button>
        </form>

        <p className="  text-center sm:px-6 text-neutral-200">Don't have an account? 
          <Link
            to="/register"
            className=" text-white px-4 py-1 rounded-xl ml-2 border hover:text-neutral-400 transition duration-200 border-neutral-600"
          >
            Sign Up
          </Link>
            
        </p>
        <small className="capitalize flex justify-items-center items-center ml-36 mt-7 text-neutral-200 ">or login with</small>
        <div className=' justify-items-center items-center'>
        <button onClick={loginWithGoogle}
     className="w-[250px] flex mt-6 relative justify-center items-center gap-2 py-2 text-neutral-500 hover:text-neutral-200 transition duration-150 rounded-md border border-neutral-400">Login with Google <FaGoogle/>
     <div className='absolute inset-x-0 -bottom-0 w-full h-px bg-gradient-to-r from-transparent to via-red-500 to-transparent'></div>
      </button>

        

        </div>
      </div>
    </div>
  );
};

export default Login;
