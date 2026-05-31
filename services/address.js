import Address from "../models/address.js";

export const getAddress = async (userId)=>{
    return await Address.findOne({user:userId}).populate('user','name')
}

export const postAddress = async (userId , value)=>{
    const address = new Address({
            ...value,
            user:user._id
        })
    await address.save();
    return address
}