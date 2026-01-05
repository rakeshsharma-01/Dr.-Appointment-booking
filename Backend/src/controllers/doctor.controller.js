import {ApiError} from "../utils/ApiError.js"
import {asyncHandler} from "../utils/asyncHandler.js"
import {ApiResponce} from "../utils/ApiResponce.js"
import jwt from "jsonwebtoken"
import { Doctor } from "../models/doctor.modal.js"
import {uploadOnCloudinary} from "../utils/cloudinary.js"
import nodemailer from "nodemailer";


const generateaccessTokenandrefreshToken = async (doctorId) => {
  const AccessToken = await jwt.sign(
    { _id: doctorId },
    process.env.ACCESS_TOKEN_SECRET,
    { expiresIn: process.env.ACCESS_TOKEN_EXPIRY }
  );

  const RefreshToken = await jwt.sign(
    { _id: doctorId },
    process.env.REFRESH_TOKEN_SECRET,
    { expiresIn: process.env.REFRESH_TOKEN_EXPIRY }
  );

  // console.log("AccessToken:", AccessToken);
  // console.log("RefreshToken:", RefreshToken);

  return { AccessToken, RefreshToken };
};




const registerDoctor = asyncHandler( async ( req, res ) =>{
 
    const { fullname, email, password } = req.body

    if (!fullname) {
        throw new ApiError(400, "name filed is required")
    }
    if (!email) {
        throw new ApiError(401, "email filed is required")
    }
    if (!password) {
        throw new ApiError(400, "password filed is required")
    }

  const existeddoctor =  await Doctor.findOne({email})

    if(existeddoctor){
        throw new ApiError(409, "email is already exist")
    }

    const avtarLocalPath = req.files?.avtar[0]?.path
    if (!avtarLocalPath) {
      throw new ApiError(404, "avtarLocalPath is required")
    }

    console.log("req.files:", req.files);
console.log("body:", req.body);



const avtar = await uploadOnCloudinary(avtarLocalPath)

if (!avtar) {
  throw new ApiError(400, "Avtar file reduire")
}

    // if (!profileImagePath) {
    //   console.error("profileImagePath file not found at local path:", avatarLocalPath);
    //   throw new ApiError(400, "profileImage file is missing");
    // }
  
   // not complete the profileimage quries

   const newdoctor = await Doctor.create({
    fullname,
    email,
    password,
    avtar: avtar.url
   })

   const createdDoctor = await Doctor.findById(newdoctor._id).select("-password -refreshToken")
   
   if (!createdDoctor) {
    throw new ApiError(500, "Something went wrong while registering the Doctor")
   }

   return res.status(201).json(
    new ApiResponce(201, createdDoctor, "Doctor registerd successfully")
   )
});


const loginDr = asyncHandler(async (req,res) =>{
    //req.body
    //find the doctor
    //chek the password
    //accessToken and RefreshToken
    //send cookies

   const { email, password } = req.body

   if (!email && password) {
    throw new ApiError(401, "email and password is required")
   }

 const doctor =  await Doctor.findOne({email });

   if(!doctor){
    throw new ApiError(401, "doctor is not exist")
   } 

   const isPasswordValid = await doctor.isPasswordCorrect(password)

   if (!isPasswordValid) {
    throw new ApiError(404, "Invalid Doctor credentials")
   }

   const { RefreshToken, AccessToken } = await generateaccessTokenandrefreshToken(doctor._id)

  //  console.log("AccessToken:", AccessToken);
  //  console.log("RefreshToken:", RefreshToken);
   

  const options = {
    httpOnly: true,
    secure: true,
    sameSite: "Lax", // or "None" if using cross-site cookies
    maxAge: 7 * 24 * 60 * 60 * 1000,
  };

  // console.log("AccessToken (type):", typeof AccessToken);
  // console.log("AccessToken:", AccessToken);

  return res
    .status(200)
    .cookie("AccessToken", AccessToken, options)
    .cookie("RefreshToken", RefreshToken, options)
    .json(
      new ApiResponce(
        200,
        {
          doctor,
          AccessToken,
          RefreshToken,
        },
        "Doctor logged in successfully"
      )
    );


})


  const logoutDoctor = asyncHandler(async (req,res) =>{
      try {
    res.clearCookie("token", {
      httpOnly: true,
      sameSite: "Lax",
      secure: false, // production me true karo
    });

    // ✅ Response dena zaroori hai
    res.status(200).json({ message: "Doctor logged out successfully" });
  } catch (error) {
    console.log("Logout error on server:", error);
    res.status(500).json({ message: "Server error during the logout" });
  }
    })

  const editprofile = asyncHandler(async (req, res) => {
  const { Specialization, qualification, hospital, availableDays, experience, availableTime, consultationFee, state, city, Phone, PostalCode} = req.body;

// console.log(req.body);


  const doctor = await Doctor.findById(req.doctor._id)
  // console.log("doctor mil gaya hai :", doctor);
  

  
  if (!doctor) {
    throw new ApiError(404, "Doctor not found");
  }

  // Update only if value is provided
  if (Specialization) doctor.Specialization = Specialization;
  if (qualification) doctor.qualification = qualification;
  if (hospital) doctor.hospital = hospital;
  if (availableDays) doctor.availableDays = availableDays;
  if (experience) doctor.experience = experience;
  if (availableTime) doctor.availableTime = availableTime;
  if (consultationFee) doctor.consultationFee = consultationFee;
 
  if (state) doctor.state = state;
  if (city) doctor.city = city;
  if (Phone) doctor.Phone = Phone;
  if (PostalCode) doctor.PostalCode = PostalCode;

  //  console.log("Specialization :",  Specialization);
   


  const updatedDoctor = await doctor.save({validateBeforeSave: false});
  // console.log("doctor updated:", updatedDoctor);
  

  return res.status(200).json(
    new ApiResponce(200, updatedDoctor, "Doctor profile updated successfully")
  );
});


const returnDoctors = asyncHandler(async (req,res) =>{
  const doctors = await Doctor.find()
  res.json(doctors)
})


const emailSent = async(req,res) =>{

     try {
      
    const {email, name, date, time, fees, reason, doctorId} = req.body
    
    

    //Nodemailer setup
    const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "rakesh7801s@gmail.com",
    pass: "xsqh zary hsen ciqy",
    
  },
});

const doctor =await Doctor.findById(doctorId)
 if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

const mailOptions = {
  from: "PriscriptoDr@gmail.com",
  to: email,
  subject: "Payment Confirmed",
   html: `
        <h2>Appointment Confirmed</h2>
        <p>Hi, your payment was successful And confirmed your Doctor!</p>
        <h3>patient</h3>
        <p><b>Name:</b> ${name}</p>
        <p><b>Date:</b> ${date}</p>
        <p><b>Time:</b> ${time}</p>
        <p><b>Booking-Hospital:</b> ${doctor.hospital}</p>
         <p><b>reason:</b> ${reason}</p>

          <h3>Doctor</h3>
        <p><b>Doctor:</b> ${doctor.fullname}</p>
        <p><b>Specialist:</b> ${doctor.Specialization}</p>
        <p><b>qualification:</b> ${doctor.qualification}</p>
        <p><b>Phone:</b> ${doctor.Phone}</p>
        <p><b>consultationFee:</b> ${doctor.fees}</p>
        
      `,

}
await transporter.sendMail(mailOptions)

res.json({ message: "Payment Success And confirmed your Doctor"})


     } catch (error) {
      console.log("Error sending email", error);
      res.status(500).json({ message: "Mail not sent"})
      
     }



}
export {
    registerDoctor,
    loginDr,
    logoutDoctor,
    editprofile,
    returnDoctors,
    emailSent
}