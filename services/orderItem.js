import OrderItem from "../models/orderItem.js";

export const getAllOrderItem = async (ordeId)=>{
    return await orderItem.find({order:ordeId})
}

export const createOrderItem = async (value)=>{
    const orderItem = new OrderItem(value)
    await orderItem.save()
    return orderItem
}