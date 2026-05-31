import { validateOrder } from "../validators/order.js";

import {createOrder,getOrderById,updateOrder} from '../services/order.js'

export const postOrder = async (req ,res)=>{
    const {error,value} = validateOrder(req.body)
    if(error) return res.status(400).send(error.details[0].message);

    const order = await createOrder(value);
    return res.status(201).send(order)
}

export const getOrder = async (req, res)=>{
    const order = await getOrderById(req.params.id);
    if(!order) return res.status(404).send({message:"Order not found"});
    return res.status(200).send(order)
}

export const patchOrder = async (req,res)=>{
    const order = updateOrder(req.params.id , req.body);
    if(!order) return res.status(400).send("Internal server error")
    
    return res.status(200).send(order)
}