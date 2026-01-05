import mongoose, { Schema } from "mongoose";
import { Doctor } from "./doctor.modal.js";
import {User} from "./user.modal.js"

const AppointmentSchema = new mongoose.Schema(
    {

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    doctor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Doctor",
        required: true
    },

    status: {
      type: String,
      enum: ["pending", "confirmed", "completed", "cancelled"],
      default: "pending"
    },
    // timeSlot: { type: String, required: true },
    reason:{type: String , required: true},
    date:{type: String , required: true},
    time:{type: String , required: true},

     paymentStatus: {
         type: String, default: "paid"
         } // unpaid, paid, refunded
    },
    {
timestamps: true
    }
)

export const Appointment = mongoose.model("Appointment", AppointmentSchema)