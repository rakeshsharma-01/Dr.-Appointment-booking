import express, { urlencoded } from "express"
const app = express()
import cookieParser from "cookie-parser"
import { registerUser } from "./controllers/user.controlle.js"

import cors from "cors"

app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST'],
    credentials: true
  }));
  
app.use(express.json({limit: "20kb"}))
app.use(express.urlencoded({extended: true, limit: true}))
app.use('/temp', express.static('temp'));
app.use(cookieParser())



//import routes
import userRoutrs from "./routes/user.routes.js"
import paymentRoutes from "./routes/paymentRoutes.js"
import doctorRouters from "./routes/doctor.routes.js"


app.use("/users", userRoutrs)
app.use("/Doctors", doctorRouters)
app.use("/payment", paymentRoutes)





export {app}