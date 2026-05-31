
import mongoose from "mongoose";

import User from './user.js'

const orderSchema = mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    status:{
        type:String,
        enum:['placed','cancelled','shipped','delivered'],
        default:'placed',
        required:true
    },
    totalAmount:{
        type:Number,
        min:0,
        default:0,
        required:true
    },
    paymentStatus:{
        type:String,
        enum:['Pending','Paid','Failed','Refunded'],
        default:'Pending'
    },
    shippingAddress:{
        type:String,
        required:true,
    }
},
{
    timestamps:true
}
)

const Order = mongoose.model('Order',orderSchema);

export default Order;