import User from "../models/user.js"
import bcrypt from 'bcrypt';

export const findUserById = async (userid) =>{
    return await User.findById(userid)
}

export const findUserByEmail = async(email)=>{
    return await User.find({email:email})
}

export const createUser = async (value)=>{
    const hashpassword = await bcrypt.hash(value.password , 12)
    const user = new User({
        name:value.name,
        email:value.email,
        password:hashpassword
    })
    await user.save();
    return user
}