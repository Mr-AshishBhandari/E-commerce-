import { validateCartItem } from "../validators/cartItem.js";

import {createCartItem,getCartItemById} from '../services/cartItem.js'

export const postCartItem = async (req ,res)=>{
    const {error, value} = validateCartItem(req.body)
    if(error) return res.status(400).send(error.details[0].message);

    const cartItem = createCartItem(value)
    res.status(201).send(cartItem)
}

export const getCartItem = async (req, res)=>{
    const cartItem = await getCartItemById(req.params.id)
    if(!cartItem) return res.status(404).send({message:"Cart item not found"});
    
    res.status(200).send(cartItem)
}