import mongoose from "mongoose";

import Product from "./product.js";
import User from "./user.js"

const orderItemSchema = mongoose.Schema({
    order:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Order',
        required:true
    },
    product:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Product",
        required:true
    },
    price:{
        type:Number,
        required:true,
        min:0
    },
    quantity:{
        type:Number,
        required:true,
        min:1,
        default:1
    }
});

const OrderItem = mongoose.model('OrderItem',orderItemSchema);

export default OrderItem;