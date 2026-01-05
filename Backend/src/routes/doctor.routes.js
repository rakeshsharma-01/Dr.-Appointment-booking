import { Router } from "express";
import { registerDoctor, loginDr, editprofile, returnDoctors} from "../controllers/doctor.controller.js";

import { logoutDoctor,  } from "../controllers/doctor.controller.js";
import veryfyJWTDR from "../middlewares/authDoctor.middleware.js"
import { upload } from "../middlewares/multer.middleware.js";

import { emailSent } from "../controllers/doctor.controller.js";



const router  = Router()

router.route("/registerdr").post(
    upload.fields(
        [
            {
                name: "avtar",
                maxCount: 1
            }
        ]
    ),
    
    registerDoctor)
router.route("/logindr").post(loginDr)

//secured routes



  router.get("/meDr", veryfyJWTDR, (req, res) => {
        res.status(200).json(req.doctor); 
      });



router.route("/logoutDr").post(logoutDoctor)

router.route("/editprofile").post( veryfyJWTDR, editprofile)

router.route("/api/doctors").post(returnDoctors)

// router.route("/:id").get(getDoctorById); 





router.route("/payment-success").post(emailSent)









export default router





// async (req, res) => {
//   try {
//     const { email, name, date, time, fees,doctorId,reason } = req.body;

//   console.log("Payment data received:", req.body); // debug karo
 

//     // Nodemailer setup
//     const transporter = nodemailer.createTransport({
//       service: "gmail",
//       auth: {
//         user: "rakesh7801s@gmail.com", 
//         pass: "xsqh zary hsen ciqy", 
//       },
//     });

//     const mailOptions = {
//       from: "tumharaEmail@gmail.com",
//       to: email,
//       subject: "Payment Confirmation ✅",
//       html: `
//         <h2>Appointment Confirmed</h2>
//         <p>Hi, your payment was successful!</p>
//         <p><b>Name:</b> ${name}</p>
//         <p><b>Doctor:</b> ${doctorId}</p>
//         <p><b>reason:</b> ${reason}</p>
//         <p><b>Date:</b> ${date}</p>
//         <p><b>Time:</b> ${time}</p>
//         <p><b>Fees:</b> ₹${fees}</p>
//       `,
//     };

//     await transporter.sendMail(mailOptions);

//     res.json({ message: "Payment success mail sent!" });
//   } catch (error) {
//     console.error("Error sending email:", error);
//     res.status(500).json({ message: "Mail not sent" });
//   }
// });