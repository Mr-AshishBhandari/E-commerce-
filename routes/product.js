import express from 'express';

import {validateProduct} from '../validators/product.js'

import {getAllProducts,getProduct,postProduct,deleteProduct} from '../controllers/product.js'

import { isAdminUser } from '../middleware/admin.js';

const router = express.Router();

router.get('/',getAllProducts)

router.get('/:id',getProduct)

router.post('/',isAdminUser,postProduct)

router.delete('/:id',isAdminUser,deleteProduct)

export default router;