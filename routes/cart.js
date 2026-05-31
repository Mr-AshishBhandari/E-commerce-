import express from 'express';
import Joi from 'joi'
import Cart from '../models/cart.js';

import {getCart,postCart,deleteCart} from '../controllers/cart.js'
import {auth} from '../middleware/auth.js'

const router = express.Router();

router.get('/',auth,getCart)

router.post('/',auth,postCart)

// need to implement cascade delete for cart item
router.delete('/:id',auth,deleteCart)

export default router;