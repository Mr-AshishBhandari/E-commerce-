import Cart from "../models/cart.js";

export const getAllCart = async ()=>{
    return await Cart.find()
}

export const createCart = async (value)=>{
    const cart = new  Cart(value);
    await cart.save()
    return cart;
}

export const delCart = async (id)=>{
    const cart = await Cart.findByIDAndDelete(id)
    return cart
}