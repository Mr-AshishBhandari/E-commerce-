import Order from "../models/order.js";


export const createOrder = async (value)=>{
    const order = new Order(value);
    await order.save();
    return order
}

export const getOrderById = async(id)=>{
    return await Order.findById(id);
}

export const updateOrder = async (id , value)=>{
    const order = await Order.findOneAndUpdate(
        { _id: id },
    { $set: value },
    { new: true },
    )
    return order
}

export const updateTotalAmount = async (value,totalAmount)=>{
    const order = await Order.findByIdAndUpdate(
    value.order,
    { $inc: { totalAmount: totalAmount } },
    { new: true },
  );
  return order
}
