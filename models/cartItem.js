import mongoose from "mongoose";
import Cart from "./cart.js";
import product from './product.js'

const cartItemSchema = mongoose.Schema({
    cart:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Cart',
        required:true
    },
    products:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Product',
        requried:true
    },
    quantity:{
        type:Number,
        min:1,
        default:1,
        required:true
    }
})
const CartItem = mongoose.model('CartItem',cartItemSchema)

export default CartItem;