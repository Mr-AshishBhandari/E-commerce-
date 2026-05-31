import express from 'express';

import { getUserAddress,postUserAddress } from '../controllers/address.js';

import { auth } from '../middleware/auth.js';


const router = express.Router();

router.get('/:userId',auth,getUserAddress)

router.post('/:userId',auth,postUserAddress)

export default router