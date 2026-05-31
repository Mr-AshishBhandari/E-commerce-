import express from 'express';

import {getCategory,postCategroy,deleteCategory} from '../controllers/category.js'

import {isAdminUser} from '../middleware/admin.js'

const router = express.Router();

router.get('/',getCategory);

router.post('/',isAdminUser,postCategroy);

router.delete('/:id',isAdminUser,deleteCategory);

export default router;