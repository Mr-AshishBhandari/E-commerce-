import Joi from "joi";
import joiObjectid from 'joi-objectid'

export const validateOrder = (data)=>{
    const schema = Joi.object({
        user:Joi.joiObjectid().required(),
        shippingAddress : Joi.string().required() 
    })
    return schema.validate(data)
}