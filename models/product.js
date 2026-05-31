
import mongoose from "mongoose";

import Category from './category.js'

const productSchema = mongoose.Schema({
    name:{
        type:String,
        min:3,
        max:64,
        required:true
    },
    description:{
        type:String,
        max:256
    },
    price:{
        type:mongoose.Schema.Types.Decimal128,
        required:true,
        min:0,
    },
    stock:{
        type:Number,
        min:0,
        default:0
    },
    category:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Category",
        required:true
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
});

const Product = mongoose.model('Product',productSchema);

export default Product;