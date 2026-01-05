import { Router } from "express";
import { loginUser, registerUser,logoutUser, openAi } from "../controllers/user.controlle.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { firebaseLogin } from "../controllers/auth.controller.js"
import { upload } from "../middlewares/multer.middleware.js";
import { appointment } from "../controllers/appointment.js";
import { Appointment } from "../models/Appointment.model.js";


const router =Router() 
router.route("/register").post(
  upload.fields(
    [
      {
        name:"avtar",
        maxCount: 1
      }
    ]
  ),
    registerUser)
    
    router.route("/login").post(loginUser)
    router.route("/openAi").post(openAi)


      //secured routes
         router.get("/me", verifyJWT, (req, res) => {
        res.status(200).json(req.user); 
      });

         router.post("/logout",logoutUser)


         router.post("/firebase-login", firebaseLogin);
         router.route("/appointment").post(verifyJWT,  appointment)


         // Get all appointments of logged-in user
router.get("/appointment", verifyJWT, async (req, res) => {
  try {
    const appointments = await Appointment.find({ user: req.user._id })
      .populate("doctor") // doctor details
      .populate("user", "name email") // optional - user details
      .sort({ date: -1 }); // latest first

    res.json({
      success: true,
      count: appointments.length,
      appointments,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Failed to fetch appointments" });
  }
});


export default router