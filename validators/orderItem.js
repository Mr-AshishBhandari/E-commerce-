import Joi from "joi";  
import joiObjectid from 'joi-objectid'

export   const validateOrderItem= (data)=>{
    const schema = Joi.object({
        order:Joi.joiObjectid().required(),
        product:Joi.joiObjectid().required(),
        price:Joi.number().min(0).required(),
        quantity:Joi.number().min(1)
    })
    return schema.validate(data)
}