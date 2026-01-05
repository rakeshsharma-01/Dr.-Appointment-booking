import {v2 as cloudinary} from "cloudinary"
import fs from "fs"
import dotenv from "dotenv"
dotenv.config(  )

cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
      api_key: process.env.CLOUDINARY_API_KEY, 
    api_secret: process.env.CLOUDINARY_API_SECRET
});


const uploadOnCloudinary = async(avtarLocalPath) =>{
    try {
        if (!avtarLocalPath) return null

    const response  = await cloudinary.uploader.upload(avtarLocalPath, {
            resource_type: "auto"
        })
        //file hasbeen uploded successfully
        
        
        console.log("file is upload on cloudinary ", response.url);
        
        fs.unlinkSync(avtarLocalPath)
        return response
            
        
    } catch (error) {
         console.error("Cloudinary upload error:", error);
        fs.unlinkSync(avtarLocalPath)   // remove the locally saved temporary file as the upload operation got failed
        return null
    }
}

export {uploadOnCloudinary}