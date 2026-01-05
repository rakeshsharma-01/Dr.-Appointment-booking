import {ApiError} from "../utils/ApiError.js"
import {asyncHandler} from "../utils/asyncHandler.js"
import {ApiResponce} from "../utils/ApiResponce.js"
import { Appointment } from "../models/Appointment.model.js"
import mongoose from "mongoose"


const appointment = asyncHandler(async(req,res) =>{

try {
    
        const {doctorId, date, time, reason, name, email} = req.body


 if (!doctorId || !date || !time || !reason) {
      return res.status(400).json({ success: false, message: "Missing required fields" });
    }

     console.log("data received:", req.body);

     const existing = await Appointment.findOne({
       doctor: new mongoose.Types.ObjectId(doctorId),
        date,
        time,
     });


     if (existing) {
        return res.status(400).json({
            message: "This time slot is already booked by another patient"
        })
     }


        const newAppointment = new Appointment({
            user: req.user._id,
            doctor: doctorId,
            date,
             
             time,
            reason,
            name,
             email
        })
    
        const saved = await newAppointment.save();
    
        return res.status(201).json({
            success:true,
            appointment: saved,
            message: "Appointment booked successfully",
        })
} catch (err) {
    console.log(err);
    return res.status(500).json({success: false, message: "Booking failed"})
}
})

export 
      { appointment }