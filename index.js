import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config()

import categoryRouter from './routes/category.js'
import productRouter from './routes/product.js'
import authRouter from './routes/auth.js'
import cartRouter from './routes/cart.js'
import cartItemRouter from './routes/cartItem.js'
import reviewRouter from './routes/review.js'
import addressRouter from './routes/address.js'
import orderRouter from './routes/order.js'
import orderItemRouter from './routes/orderItem.js'


const app = express();
app.use(express.json())

const mongoDBURL = process.env.MONGODB_URL || 'mongodb://localhost:27017/e-commerce';

await mongoose.connect(mongoDBURL)

app.get('/',(req,res)=>{
    res.status(200).send("<h1>Welcome to e-commerce backend system</h1>")
})

app.use('/api/categories',categoryRouter)
app.use('/api/products',productRouter)
app.use('/api/auth',authRouter)
app.use('/api/cart',cartRouter)
app.use('/api/cartItems',cartItemRouter)
app.use('/api/reviews',reviewRouter)
app.use('/api/address',addressRouter)
app.use('/api/orders',orderRouter)
app.use('/api/orderitems',orderItemRouter)

app.listen(3000,()=>{
    console.log("server running on localhost:3000")
})