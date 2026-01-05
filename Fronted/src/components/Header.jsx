import React from "react";
import { motion } from "framer-motion";
import heroImg from "../assets/header_img.png";
import gropProfile from "../assets/group_profiles.png";
import arrowicon from "../assets/arrow_icon.svg";

const Header = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      style={{
        // width: "90%",
        
        borderRadius: "20px",
        // background: "#0d0f1d",
        padding: "40px",
        
        justifyContent: "space-around",
        alignItems: "center",
        color: "#fff",
      }}
      className="md:flex md:ml-20 mr-7"
    
    >
      {/* Left Text */}
      <div className="">
        <div className="-ml-16  md:ml-0 md:mt-8">
        <motion.h1
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1 }}
          style={{
            fontSize: "2.5rem",
            fontWeight: "bold",
            
            // WebkitBackgroundClip: "text",
            // color: "transparent",
          }}
          className="leading-tight w-[450px] font-sans text-transparent bg-clip-text bg-gradient-to-b from-[#075985] via-[#737373] to-neutral-500 flex text-center md:mt-10 px-12 md:px-0  "
        >
          <div className=" w-[500px] md:-ml-12">
         <span className="md:-ml-10"> Book </span>Appointment <br />  With Trusted Doctors
          </div>
        </motion.h1>
</div>
        {/* Subtext + Image */}
       <motion.div
  className="flex flex-col md:flex-row items-center gap-4 mt-5"
  initial={{ opacity: 0, x: -30 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ delay: 1.2 }}
>
  {/* Image */}
  <img src={gropProfile} alt="Profiles" className="w-32 ml-8 md:ml-0  md:w-24" />

  {/* Text */}
  <small
    className="text-center ml-5 md:ml-0 mt-4 md:mt-0 md:text-left"
    style={{
      background: "linear-gradient(to right, #06b6d4, #a855f7, #ec4899)",
      WebkitBackgroundClip: "text",
      color: "transparent",
    }}
  >
    Simply browse through our extensive list of trusted doctors, <br />
    schedule your appointment hassle-free.
  </small>
</motion.div>


        {/* Button */}
        <motion.a
          href="#speciality"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="hidden px-4 relative py-3 rounded-lg my-10 border hover:focus:ring-2 focus:ring-sky-500 border-neutral-600 gap-3 text-neutral-400  hover:text-neutral-300 transition duration-300 w-[210px] md:flex "
        
        >
          <div className="absolute inset-x-0 bottom-0 h-px w-full bg-gradient-to-r from-transparent via-red-600 to-transparent"></div>
          Book Appointment <img src={arrowicon} alt="" style={{ width: "12px" }} />
        </motion.a>
      </div>

      {/* Right Image */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8 }}
        className=""
      >
        <motion.img
        
          src={heroImg}
          alt="Hero"
          style={{ width: "550px", marginTop: "40px", }}
          className="md:mb-20 ml-5 md:ml-0"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 400 }}
        
        />  
      </motion.div>
    </motion.section>
  );
};

export default Header;






// import heroImg from "../assets/header_img.png";
// import gropProfile from "../assets/group_profiles.png";
// import arrowicon from "../assets/arrow_icon.svg";

// const Header = () => {
//   return (
//     <section
     
//       className="w-full flex justify-around items-center rounded-xl mt-9 bg-[#0d0f1d]"
//     >
//       <div className="textStore text-white">
//         <h1 className="text-4xl font-bold  bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 bg-clip-text text-transparent
// ">
//           Book Appointment <br /> With Trusted Doctors
//         </h1>

//         <div className="flex mt-5 items-center gap-4">
//           <img src={gropProfile} alt="" />
//           <small className="bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 text-transparent bg-clip-text">
//             Simply browse through our extensive list of trusted doctors, <br />
//             schedule your appointment hassle-free.
//           </small>
//         </div>
        
//          <a href="#speciality" className="flex items-center gap-2 bg-gradient-to-r from-pink-300 via-emerald-400 to-blue-500 px-8 py-3 rounded-full text-gray-600 text-sm   hover:scale-105 transition-all duration-300 w-52 mt-5">
//             Book Appoinment <img className="w-3" src={arrowicon} alt="" />

//          </a>
        
//       </div>

//       <div>
//         <img src={heroImg} alt="" className="w-[500px] mt-20" />
//       </div>
//     </section>

//   )
// }

// export default Header



// HoverCard.js
// import React from "react";
// import { motion } from "framer-motion";
// import heroImg from "../assets/header_img.png";
// import gropProfile from "../assets/group_profiles.png";
// import arrowicon from "../assets/arrow_icon.svg";
// import "./Header.css"; // custom styling

// const Header = () => {
//   return (
//     <motion.section
//       className="header-section"
//       initial={{ opacity: 0, y: -50 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.6 }}
//     >
//       <div className="text-box">
//         <motion.h1
//           className="gradient-text"
//           whileHover={{ scale: 1.02 }}
//         >
//           Book Appointment <br /> With Trusted Doctors
//         </motion.h1>

//         <div className="profile-info">
//           <img src={gropProfile} alt="profiles" />
//           <small className="gradient-subtext">
//             Simply browse through our extensive list of trusted doctors, <br />
//             schedule your appointment hassle-free.
//           </small>
//         </div>

//         <motion.a
//           href="#speciality"
//           className="gradient-button"
//           whileHover={{ scale: 1.08 }}
//           whileTap={{ scale: 0.95 }}
//         >
//           Book Appointment <img src={arrowicon} alt="arrow" />
//         </motion.a>
//       </div>

//       <motion.div
//         className="img-box"
//         initial={{ opacity: 0, x: 100 }}
//         animate={{ opacity: 1, x: 0 }}
//         transition={{ delay: 0.3, duration: 0.5 }}
//       >
//         <img src={heroImg} alt="hero" />
//       </motion.div>
//     </motion.section>
//   );
// };

// export default Header;


// // ---------------- CSS Styles ------------------
// const styles = {
//   wrapper: {
//     position: "relative",
//     width: "100%",
//     height: "100vh",
//     background: "#0d0f1d",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     overflow: "hidden",
//   },
//   light: {
//     position: "fixed",
//     width: "150px",
//     height: "150px",
//     borderRadius: "50%",
//     background: "radial-gradient(circle, rgba(255,255,0,0.3) 0%, transparent 80%)",
//     pointerEvents: "none",
//     zIndex: 0,
//   },
//   card: {
//     display: "flex",
//     justifyContent: "space-between",
//     alignItems: "center",
//     backgroundColor: "#1a1c2c",
//     padding: "40px",
//     borderRadius: "20px",
//     width: "85%",
//     color: "white",
//     transition: "transform 0.3s ease",
//     zIndex: 2,
//   },
//   textBox: {
//     maxWidth: "500px",
//   },
//   heading: {
//     fontSize: "32px",
//     fontWeight: "bold",
//     background: "linear-gradient(to right, #ff6ec4, #7873f5)",
//     WebkitBackgroundClip: "text",
//     color: "transparent",
//   },
//   profileBox: {
//     display: "flex",
//     alignItems: "center",
//     gap: "12px",
//     marginTop: "20px",
//   },
//   profileImg: {
//     width: "50px",
//   },
//   text: {
//     color: "#aaa",
//     fontSize: "14px",
//   },
//   button: {
//     marginTop: "20px",
//     background: "linear-gradient(to right, #ff6ec4, #42e695)",
//     color: "#1f1f1f",
//     padding: "10px 20px",
//     borderRadius: "999px",
//     textDecoration: "none",
//     display: "inline-flex",
//     alignItems: "center",
//     gap: "10px",
//     fontWeight: "bold",
//     transition: "transform 0.3s ease",
//   },
//   heroImg: {
//     width: "400px",
//   }
// };
