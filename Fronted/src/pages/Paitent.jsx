import React from 'react'
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion"
import Register from './Register';
import Dregister from "./Registerdr"



const Paitent = () => {

const navigate = useNavigate();



  return (
     <div className="min-h-screen flex flex-col mt-12 items-center justify-center bg-transparent  ">
      {/* <motion.h1
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{delay: 0.5 ,duration: 0.5}}
        className="text-3xl md:text-5x mb-20 font-bold text-neutral-400 hover:text-neutral-300 "
      >
        Who are you?
      </motion.h1> */}

      <div className="flex-col md:flex-row flex  gap-10 mb-60 focus:ring-2 focus:ring-sky-500 focus:outline-none">
        {/* Doctor Card */}
        <motion.div
        initial= {{opacity:0, y:50}}
        animate={{opacity:1, y:1}}
        transition={{delay:1, duration:0.5}}
          
         
          onClick={() => navigate("/Dregister")}
          className="cursor-pointer shadow-xl border border-neutral-600 rounded-2xl md:text-neutral-500 text-neutral-100 hover:text-neutral-400  p-4   text-center w-64 "
        >
         
          <i class="fa-solid fa-user-doctor text-4xl"></i>
          <h2 className="text-xl mt-3 font-semibold">I am a Doctor</h2>
        </motion.div>
      

        {/* Patient Card */}
        <motion.div
         initial= {{opacity:0, y:50}}
        animate={{opacity:1, y:1}}
        transition={{delay:1.3, duration:0.5}}
         
          onClick={() => navigate("/Register")}
          className="cursor-pointer border border-neutral-600 md:text-neutral-500 text-neutral-100 hover:text-neutral-400 shadow-xl rounded-2xl p-4 text-center w-64"
        >
          <i class="fa-solid fa-user text-4xl"></i>
          <h2 className="text-xl font-semibold mt-3">I am a Patient</h2>
        </motion.div>
      </div>
    </div>
  )
}

export default Paitent
