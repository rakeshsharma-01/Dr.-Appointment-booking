import React from 'react'
import { motion } from "framer-motion"

const ApoointmentCon = () => {
  return (
    <div
    
    className='flex justify-center items-center h-[300px] mt-4 gap-3 flex-col'>
       {/* <i class="fa-solid fa-user-doctor text-4xl text-cyan-600 mt-14"></i> */}
      <motion.h1
      initial ={{opacity:0, scale:0.8}}
    animate ={{opacity:1, scale:1}}
    transition={{delay:0.5, duration:0.6, ease: [0.68, -0.55, 0.27, 1.55] }}
      className='text-blue-600 text-2xl mt-3'>Your Doctor is Confirmed </motion.h1>
    <motion.i 
    initial ={{opacity:0, scale:0.8}}
    animate ={{opacity:1, scale:1}}
    transition={{delay:0.8, duration:0.9, ease: [0.68, -0.55, 0.27, 1.55] }}
    class="fa-solid fa-circle-check text-6xl text-cyan-600 mt-3"></motion.i>
    </div>
  )
}

export default ApoointmentCon
