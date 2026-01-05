import React from "react";
import video from "../assets/video.mp4";
import {motion, useInView} from "framer-motion"
import { useRef } from "react";


const HealthBanner = () => {


const ref = useRef(null)
const isInView = useInView(ref, {once:false, margin: '-100px'})

  return (
    <motion.div
    ref={ref}
    initial={{opacity:0, y:-30}}
    animate={ isInView ? {opacity:1,y:0}: {}}
    transition={{delay:0.5}}
    className=" px-6 py-10 flex flex-col md:flex-row md:max-w-[1220px] md:ml-40 items-center justify-between gap-8 mt-11">
      <div className="max-w-xl ml-4">
        <motion.h2
        initial={{opacity:0,x:-30}}
        animate={isInView ?{opacity:1, x:0}:{}}
        transition={{delay:1}}
        className="text-4xl md:text-4xl md:-ml-8 font-bold bg-gradient-to-b from-green-400 to-blue-600 bg-clip-text text-transparent ">
          Your Health is Our Priority ❤️
        </motion.h2>
        <motion.p
         initial={{opacity:0,x:-30}}
        animate={isInView ?{opacity:1, x:0}:{}}
        transition={{delay:1.3}}
        className="text-lg bg-gradient-to-b md:-ml-8 md:mt-8 from-green-400 to-blue-600 bg-clip-text text-transparent mt-6 ">
          We are committed to providing the best medical care with compassion,
          expertise, and trust. Let us walk with you towards a healthier life.
        </motion.p>
      </div>

      <div className="w-full">
       <video
  src={video}
  autoPlay
  muted
  loop
 
  className="  rounded-xl shadow-lg md:ml-5"
/>

       
      </div>
    </motion.div>
  );
};

export default HealthBanner;
