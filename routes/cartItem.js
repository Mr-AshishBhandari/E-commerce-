import express from 'express';

import {postCartItem,getCartItem} from '../controllers/cartItem.js'
import { auth } from '../middleware/auth.js';

const router = express.Router();

router.get('/:id',auth,getCartItem)

router.post('/',auth,postCartItem)

export default router;