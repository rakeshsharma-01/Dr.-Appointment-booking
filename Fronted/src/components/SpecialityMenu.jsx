import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { specialityData } from '../assets/asset';

const SpecialityMenu = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1 }}
      className='flex flex-col mt-9 max-w-7xl md:max-w-[1220px] md:ml-40 rounded-xl items-center gap-6 py-16 px-4 text-gray-800 bg-gradient-to-b from-gray-900 via-slate-900 to-gray-800'
      id='speciality'
    >
      {/* Gradient Heading */}
      <motion.h1
        initial={{ opacity: 0, x: -30 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ delay: 0.5, duration: 0.6 }}
        className='text-3xl sm:text-4xl font-bold bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent drop-shadow-lg'
      >
        Find by Speciality
      </motion.h1>

      {/* Gradient Subheading */}
      <motion.p
        initial={{ opacity: 0, x: -30 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ delay: 0.8 }}
        className='sm:w-1/2 text-center text-lg sm:text-xl bg-gradient-to-r from-blue-300 to-teal-200 bg-clip-text text-transparent drop-shadow-md'
      >
        Simply browse through our extensive list of trusted doctors, schedule your appointment hassle-free.
      </motion.p>

      {/* Speciality Card Container */}
      <div className='flex sm:justify-center gap-8 pt-8 w-full overflow-x-auto scrollbar-hide px-4'>
        {specialityData.map((item, index) => (
          <Link
            onClick={() => scrollTo(0, 0)}
            key={index}
            to={`/doctors/${item.speciality}`}
            className='flex flex-col items-center text-white text-sm cursor-pointer flex-shrink-0 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 hover:scale-105 hover:shadow-lg transition-all duration-500 ease-in-out min-w-[120px] sm:min-w-[150px]'
          >
            <img
              className='w-16 sm:w-20 mb-3 rounded-full border border-white/30 shadow-md'
              src={item.image}
              alt={item.speciality}
            />
            <p className='mt-2 text-center font-medium text-white bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent'>
              {item.speciality}
            </p>
          </Link>
        ))}
      </div>
    </motion.div>
  );
};  

export default SpecialityMenu;
