import mongoose from "mongoose";

import User from './user.js'

const addressSchema = mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
    },
    contact:{
        type:String,
        required:true,
    },
    city:{
        type:String,
        required:true,
    },
    postalCode:{
        type:Number,
        required:true,
        max:99999
    },
    street:{
        type:String,
        required:true
    }
})

const Address = mongoose.model('Address',addressSchema);

export default Address;