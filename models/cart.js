import mongoose from "mongoose";
import User from "./user.js";

const cartSchema = mongoose.Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    }
},
    {
        timestamps:true
    }
)

const Cart = mongoose.model('Cart',cartSchema)

export default Cart;