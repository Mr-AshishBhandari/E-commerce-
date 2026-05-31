import express from 'express';

const router = express.Router();

router.get('/api/users/me',(req,res)=>{
    res.send({message:"Under construction..."})
})