import { updateTotalAmount } from '../services/order.js';
import {getAllOrderItem} from '../services/orderItem.js';

export const getOrderItemByOrderId = async (req , res)=>{
    const orderItems = await getAllOrderItem(req.params.orderId);
    if (orderItem.length === 0)
    return res.status(404).send({ message: "OrderItem not found" });
    res.status(200).send(orderItem);
}

export const createOrderItem = async (req, res)=>{
    const { error, value } = validateOrderItem(req.body);
      if (error) return res.status(400).send(error.details[0].message);
    
      const orderItem = await createOrderItem()
      const totalAmount = Number(value.price * value.quantity);
     await updateTotalAmount(value , totalAmount)

    if (!order) return res.status(404).send({ message: "Order not found" });

    return res.status(201).send(orderItem);
}
