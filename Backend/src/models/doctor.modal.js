// models/Doctor.js
import mongoose from "mongoose";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"

const doctorSchema = new mongoose.Schema({
  fullname: {
    type: String,
    required: true,
    trim: true,
  },
  Specialization: {
    type: String,
    
     enum: ["Cardiologist", "Dermatologist", "Dentist", "Pediatrician", "Neurologist", "Orthopedic", "Psychiatrist", "Other"]
  },
  experience: {
    type: Number,
   
    min: 0,
  },
  qualification: {
    type: String,
    
  },
  hospital: {
    type: String,
    default: "Independent"
  },
  availableDays: {
    type: [String], // ["Monday", "Wednesday", "Friday"]
  },
  availableTime: {
    start: String, // e.g., "09:00 AM"
    end: String,   // e.g., "05:00 PM"
  },
  consultationFee: {
    type: Number,
    default: 500,
  },

 
  state: {
    type: String,
    
  },
  city: {
    type: String,
   
  },
  Phone: {
    type: Number,
   
  },
  PostalCode: {
    type: Number,
    
  },
 
  
  email: {
    type: String,
    required: true,
    unique: true,
  },
  avtar: {
    type: String, // Cloudinary URL ya direct URL
  },
  // isVerified: {
  //   type: Boolean,
  //   default: false, // Admin verify karega
  // },
  createdAt: {
    type: Date,
    default: Date.now,
  },
     refreshToken: {
        type: String
     },
     password: {
        type: String,
        required: [true, "password is required"]

    },
});



doctorSchema.pre("save", async function (next){

if(!this.isModified("password")) return next()

 this.password =  await bcrypt.hash(this.password, 10)
 next()
 console.log(this.password);
 
})

doctorSchema.methods.isPasswordCorrect = async function (password) {
 return await bcrypt.compare(password, this.password)
};


export const Doctor =  mongoose.model("Doctor", doctorSchema);
