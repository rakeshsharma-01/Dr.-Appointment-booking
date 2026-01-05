import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import logo from "../assets/logo.svg";
import profile from "../assets/profile_pic.png";
import dropicon from "../assets/dropdown_icon.svg";
import { useSelector, useDispatch } from "react-redux";
import { logout, LogoutDr } from "../redux/authSlice"; // import your logout action
import axios from "axios";
import Paitent from "../pages/Paitent";
import { IconMenu2 } from '@tabler/icons-react'
import { motion, AnimatePresence } from "framer-motion";


const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [open, setopen] = useState(false)

  const user = useSelector((state) => state.auth.user);
  const doctor = useSelector((state) => state.auth.doctorinfo)
  console.log(" Navbar user from Redux:", user);

  const handleLogout = async () => {
    try {
      await axios.post("http://localhost:8000/users/logout", {}, {
        withCredentials: true
      });
      dispatch(logout());
      dispatch(LogoutDr());
      localStorage.removeItem("user");
      sessionStorage.removeItem("user");

      console.log("✅ Logout successful");
      navigate("/Paitent");
    } catch (error) {
      console.error(" Logout error", error);
    }
  };




const menuVariants = {
  hidden: { opacity: 0, height: 0 },
  visible: {
    opacity: 1,
    height: "auto",
    transition: {
      duration: 0.4,
      ease: "easeInOut",
      when: "beforeChildren",
      staggerChildren: 0.1
    }
  },
  exit: {
    opacity: 0,
    height: 0,
    transition: { duration: 0.3 }
  }
};




  return (
    <div className="relative flex max-w-6xl mx-auto items-center p-5 justify-between text-sm   shadow-2xl border-b border-neutral-700 mt-2  py-2 ">
      <img className=" w-40 md:w-44 cursor-pointer" src={logo} alt="logo" />
       <div className="  hidden md:flex justify-center gap-16 items-center">
      <ul className="flex items-start max-w-4xl gap-8 font-semibold">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `block py-2 pr-4 pl-3 duration-200 ${
              isActive ? "text-cyan-700" : "text-gray-700"
            } border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 hover:text-cyan-700 lg:p-0`
          }
        >
          HOME
        </NavLink>
        <NavLink
          to="/Doctors"
          className={({ isActive }) =>
            `block py-2 pr-4 pl-3 duration-200 ${
              isActive ? "text-cyan-700" : "text-gray-700"
            } border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 hover:text-cyan-700 lg:p-0`
          }
        >
          DOCTORS
        </NavLink>
        <NavLink
          to="/ABOUT"
          className={({ isActive }) =>
            `block py-2 pr-4 pl-3 duration-200 ${
              isActive ? "text-cyan-700" : "text-gray-700"
            } border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 hover:text-cyan-700 lg:p-0`
          }
        >
          ABOUT
        </NavLink>
        <NavLink
          to="/CONTACT"
          className={({ isActive }) =>
            `block py-2 pr-4 pl-3 duration-200 ${
              isActive ? "text-cyan-700" : "text-gray-700"
            } border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 hover:text-cyan-700 lg:p-0`
          }
        >
          CONTACT
        </NavLink>
      </ul>
</div>
      <div className="">
        {user || doctor ? (
          <div className="relative group flex items-center gap-2 cursor-pointer z-40">
            {user? (<img className="w-10 h-10 rounded-full"  src={user.avtar} alt="profile" />  ) : 
            (  <img src={doctor.avtar} className="w-10 h-10 rounded-full" alt="" /> )}
           
            <img className="w-2.5" src={dropicon} alt="dropdown" />
            <div className="absolute top-0 right-0 pt-14 text-base font-medium text-gray-600 z-20 hidden group-hover:block">


              
              <div className="min-w-48 bg-stone-100 rounded flex flex-col gap-3 p-4">

                <p
                
                  onClick={() => navigate(user ? "/MyProfile" : "/DoctorProfile")} 

                  className="hover:text-black cursor-pointer text-sm md:text-base"
                >
                  My Profile
                </p> 
                <p
                  onClick={() => navigate("my-appointments")}
                  className="hover:text-black cursor-pointer text-sm md:text-base"
                >
                  My Appointments
                </p>
                <p
                  onClick={handleLogout}
                  className="hover:text-black cursor-pointer text-sm md:text-base"
                >
                  Logout
                </p>



<div className="w-full h-px bg-red-500"></div>

<ul className="flex flex-col gap-2  md:hidden">
        <NavLink
          to="/"
           className={`text-sm`}  
        >
          HOME
        </NavLink>
        <NavLink
          to="/Doctors"
         className={`text-sm`}
        >
          DOCTORS
        </NavLink>
        <NavLink
          to="/ABOUT"
         className={`text-sm`}
        >
          ABOUT
        </NavLink>
        <NavLink
          to="/CONTACT"
         className={`text-sm`}
        >
          CONTACT
        </NavLink>
      </ul>


              </div>
            </div>
          </div>
        ) : (
          
          <button
            onClick={() => navigate("/Paitent")}
            className=" hidden md:relative border border-neutral-700 px-3 shadow-lg text-shadow-md tracking-wide py-3 md:block rounded-lg text-white font-bold"
          >
            <div className="absolute inset-x-0 -bottom-px h-px w-full bg-gradient-to-r from-transparent via-sky-600 to-transparent"></div>
            Create account
          </button> 
          
          
        )} 


{
  user ? (
    // Mobile me profile image clickable banayenge
    // <img className="w-10 h-10 rounded-full"  src={`http://localhost:8000/temp/${user.avtar.split("\\").pop()}`} alt="profile" /> 

     <></>
    
  ) : (
    // Agar user nahi hai to hamburger icon
    <button
      onClick={() => setopen(!open)}
      className="md:hidden"
    >
      <IconMenu2 stroke={2} className="bg-neutral-500 rounded-sm" />
    </button>
  )
}

     {
      open && 
      
      
      <div className=" md:hidden absolute mt-1 mr-2 flex justify-end inset-x-0 bg-transparent rounded-md shadow-md top-15 max-w-2-[95%] mx-auto">

   



         <ul 
        
         
         className="flex flex-col w-[120px] rounded-lg justify-end  items-center p-2 bg-neutral-300 z-50  font-semibold">


          
           <div className="relative group flex flex-col-reverse items-center gap- cursor-pointer z-40">
            <div className="flex justify-center items-center flex-col gap-3">
              <button
        //      
            onClick={() => {
              navigate("/Paitent")
              setopen(false)
            }
            
            }
            className=" md:relative border border-neutral-700 px-2 shadow-lg text-shadow-md tracking-wide py-1 md:block rounded-lg text-black font-bold"
          >
            <div className="absolute inset-x-0 -bottom-px h-px w-full bg-gradient-to-r from-transparent via-sky-600 to-transparent"></div>
            Sign Up
          </button>

        
        
         

       <button
    
           onClick={() => {
    navigate("/Paitent");
    setopen(false);
  }}
            
            className=" md:relative border border-neutral-700 px-3
            
            shadow-lg text-shadow-md tracking-wide py-1 md:block rounded-lg text-black font-bold"
          >
            <div className="absolute inset-x-0 -bottom-px h-px w-full bg-gradient-to-r from-transparent via-sky-600 to-transparent"></div>
            Sign In
          </button>
          </div>

       <div className="">
        
        <NavLink
          to="/ABOUT"
         
          className={({ isActive }) =>
            ` py-2 flex justify-center items-center  pr-4 pl-3 duration-200 ${
              isActive ? "text-cyan-700" : "text-gray-700"
            } lg:hover:bg-transparent lg:border-0 hover:text-cyan-700 lg:p-0`
          }
        >
           <i class="fa-solid fa-circle-user mr-4"></i>    
           <p className="mr-5">ABOUT</p>
        </NavLink>
        </div>

        <div className="mr-3">
       
        <NavLink
       
          to="/CONTACT"
           onClick={() => setopen(false)}
          className={({ isActive }) =>
            ` py-2 pr-4 pl-3 duration-200 ${
              isActive ? "text-cyan-700" : "text-gray-700"
            }  lg:hover:bg-transparent lg:border-0 hover:text-cyan-700lg:p-0 flex justify-center items-center`
          }
        >
          <i class="fa-solid fa-phone"></i>
         <p className="ml-3"> CONTACT</p>
        </NavLink>
        </div>
<div className="">
  
 <NavLink

          to="/Doctors"
           onClick={() => setopen(false)}
          className={({ isActive }) =>
            `flex justify-center items-center py-2 pr-4 pl-3 mr-1 duration-200 ${
              isActive ? "text-cyan-700" : "text-gray-700"
            }   lg:hover:bg-transparent lg:border-0 hover:text-cyan-700 lg:p-0`
          }
        >
          <i class="fa-solid fa-user-doctor mr-4"></i>
        <p className="mr-1"> DOCTORS </p>
        </NavLink>
        </div>
  
<div className="mr-9">
  
                <NavLink
       
          to="/"
            onClick={() => setopen(false)}
          className={({ isActive }) =>
            `flex justify-center items-center py-2 pr-4 pl-3 duration-200 ${
              isActive ? "text-cyan-700" : "text-gray-700"
            }  lg:hover:bg-transparent lg:border-0  lg:p-0`
          }
        >
          <i class="fa-solid fa-house ml-3"></i>
        <p className="ml-5">  HOME </p>
        </NavLink>
        </div>
        </div>
      </ul>
      </div>
     }
      </div>
         
    </div>
  );
};

export default Navbar;


// bg-primary text-white px-8 py-3 rounded-full font-serif hidden md:block bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500