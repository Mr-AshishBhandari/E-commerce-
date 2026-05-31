import {validateCart} from '../validators/cart.js'
import {getAllCart,createCart,delCart} from '../services/cart.js'

export const getCart= async (req ,res)=>{
    const cart = await getAllCart();
    if(!cart) return res.status(404).send({message:"Cart not found"});

    return res.status(200).send(cart)
}

export const postCart = async (req,res)=>{
    const {error,value} = validateCart(req.body) //replace this with req.user

    if(error) return req.status(400).send(error.details[0].message);
    
    const cart = await createCart(value);
    res.status(201).send(cart)
}

export const deleteCart = async (req,res)=>{
    const cart = await delCart(req.params.id)
    if(!cart) return res.status(400).send({message:"Cart not found"});
    return res.status(200).send(cart)
}