import jwt from 'jsonwebtoken';
import dotenv from "dotenv";

dotenv.config();

export const auth = (req,res,next)=>{
    const token = req.header('x-auth-token');

    if(!token) return res.status(401).send("Access Denied.");

    try {
        const decode = jwt.verify(token,process.env.JWT_SECRET_KEY);
        req.user = decode;
        next();
    } catch (error) {
        res.status(401).send("Invalid access token")
    }
}