import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { Doctor } from "../models/doctor.modal.js";
import jwt from "jsonwebtoken";

  const veryfyJWTDR = asyncHandler( async(req,res, next) =>{
   try {
     const token = req.cookies?.AccessToken
     console.log("token recived :", token);
     
 
     if (!token) {
         throw new ApiError(401, "Unauthorized request")
     }
 
   
     const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET)
 
     const doctor = await Doctor.findById(decodedToken._id).select("-password -refreshToken")
     
    //  console.log("doctor mil gaya:", doctor);
     
     if (!doctor) {
         throw new ApiError(401, "Invalid AccessToken")
     }
 
     req.doctor = doctor
     next()
   } catch (error) {
    throw new ApiError(401, error?.message || "Invalid access Token")
    
   }    
})

export default veryfyJWTDR