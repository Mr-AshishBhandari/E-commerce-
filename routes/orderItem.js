import express from "express";

import {getOrderItemByOrderId,createOrderItem} from '../controllers/orderItem.js'

import { auth } from "../middleware/auth.js";

const router = express.Router();

router.get("/:orderId",auth,getOrderItemByOrderId);

router.post("/",auth, createOrderItem);

export default router