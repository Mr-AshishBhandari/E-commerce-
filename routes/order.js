import express from "express";

import {postOrder,getOrder,patchOrder} from '../controllers/order.js'
import { auth } from "../middleware/auth.js";

const router = express.Router();

router.get("/:id",auth,getOrder);

router.post("/",auth, postOrder);

router.patch("/:id",auth ,patchOrder);

export default router