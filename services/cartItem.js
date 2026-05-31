
import CartItem from "../models/cartItem.js";

export const createCartItem = async (value)=>{
    const cartItem = new CartItem(value)
    await cartItem.save()
    return cartItem
}

export const getCartItemById = async (id)=>{
    const cartItem = await CartItem.findById(id)
    return cartItem
}