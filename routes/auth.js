import express from 'express';
import Joi from 'joi';
import bcrypt from 'bcrypt';

import User from '../models/user.js';
import  {validateUser}  from '../validators/user.js';

import {registerUser,loginUser} from '../controllers/auth.js'

const router = express.Router();

router.get('/', async (req,res) =>{
    const user = await User.find();
    res.status(200).send(user)
})


router.post('/register',registerUser)

router.post('/login',loginUser)


export default router;