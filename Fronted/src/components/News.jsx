
import React from 'react';
import Marquee from "react-fast-marquee";
import Typewriter from "typewriter-effect";


const News = () => {
  return (
    
        <div className="flex flex-col rounded-xl justify-center bg-transparent items-center md:max-w-[1225px] md:ml-40 "> 
       <h1 className="md:text-4xl text-2xl font-bold bg-gradient-to-r from-red-400 via-yellow-400 to-green-400 bg-clip-text text-transparent mb-10">
      <Typewriter
        options={{
          strings: ["Skip the Wait – Book Instantly!"],
          autoStart: true,
          loop: true,
          delay: 50, // har character ke beech ka time (ms)
        }}
      />
    </h1>
      {/* <p className="text-3xl mb-6  relative text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-green-500 typewriter">
        Your Health, Just a Click Away
Safe, Fast & Convenient Healthcare at Your Fingertips
      </p> */}
   <div className='md:w-[1200px]'>
       <Marquee
      pauseOnHover={true}
      gradient={false}
      gradientColor={[255, 255, 255]} // white background
      speed={50}
    >
      <span className="bg-gradient-to-r from-blue-500 to-green-500 bg-clip-text text-transparent md:text-4xl text-xl">
        Your Health, Just a Click Away | Safe, Fast & Convenient Healthcare at Your Fingertips  !       
      </span>
    </Marquee>
    </div>
        
      
       
  <button className=" text-xl mt-12 text-neutral-200 hover:text-neutral-500 border border-neutral-400 px-8 py-3 rounded-xl font-bold  transition duration-500">
    Join Now
  </button>
{/* </div> */}

      </div>
      
     




   
  );
};

export default News;
