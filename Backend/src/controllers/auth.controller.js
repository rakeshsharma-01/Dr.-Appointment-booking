import jwt from "jsonwebtoken";
import admin from "../config/firebase-admin.js";

export const firebaseLogin = async (req, res) => {
  try {
    const { token } = req.body;
    const decoded = await admin.auth().verifyIdToken(token);
    const { email, name, picture, uid } = decoded;

    const appToken = jwt.sign({ email, uid }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.status(200).json({
      token: appToken,
      user: { email, name, picture },
    });
  } catch (error) {
    console.error("Firebase Login Error:", error);
    res.status(401).json({ message: "Invalid Firebase token" });
  }
};

export default { firebaseLogin };
