import React, { useRef } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import appointment from "../assets/appointment_img.png";

const Banner = () => {
  const navigate = useNavigate();
  const ref = useRef(null);
  const isInView = useInView(ref, { threshold: 0.2 });

  // Control animations manually
  const controls = useAnimation();

  React.useEffect(() => {
    if (isInView) {
      controls.start("visible");
    } else {
      controls.start("hidden");
    }
  }, [isInView, controls]);

  // Animation Variants
  const containerVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  const leftVariant = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { delay: 0.4, duration: 0.6 },
    },
  };

  const textVariant = {
    hidden: { opacity: 0, x: -30 },
    visible: (delayTime) => ({
      opacity: 1,
      x: 0,
      transition: { delay: delayTime, duration: 0.6 },
    }),
  };

  const imageVariant = {
    hidden: { opacity: 0, x: 30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { delay: 0.6, duration: 0.6 },
    },
  };

  return (
    <motion.div
      ref={ref}
      variants={containerVariant}
      initial="hidden"
      animate={controls}
      className="flex flex-col md:flex-row items-center md:max-w-[1225px] md:ml-40 justify-between rounded-lg md:px-14 lg:px-12 my-20 bg-[#17192d]"
    >
      {/* Left Side */}
      <motion.div
        className="flex-1 py-8 sm:py-10 md:py-16 lg:py-24 lg:pl-5"
        variants={leftVariant}
        initial="hidden"
        animate={controls}
      >
        <motion.p
          className="text-xl sm:text-2xl md:text-3xl lg:text-5xl font-semibold text-white"
          variants={textVariant}
          custom={0.6}
          initial="hidden"
          animate={controls}
        >
          Book Appointment
        </motion.p>

        <motion.p
          className="text-white mt-4 text-sm sm:text-lg"
          variants={textVariant}
          custom={0.8}
          initial="hidden"
          animate={controls}
        >
          With 100+ Trusted Doctors
        </motion.p>

        <motion.button
          onClick={() => {
            navigate('/login');
            scrollTo(0, 0);
          }}
          whileHover={{ scale: 1.05 }}
          className="border text-sm sm:text-base text-gray-600 px-8 py-3 rounded-full mt-6"
        >
          Create Account
        </motion.button>
      </motion.div>

      {/* Right Side Image */}
      <motion.div
        className="hidden md:block md:w-1/2 lg:w-[355px] relative mt-96"
        variants={imageVariant}
        initial="hidden"
        animate={controls}
      >
        <img
          src={appointment}
          alt="appointment"
          className="w-full absolute bottom-0 right-0 max-w-md"
        />
      </motion.div>
    </motion.div>
  );
};

export default Banner;
