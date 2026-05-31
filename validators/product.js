import Joi from "joi"
import joiObjectid from 'joi-objectid'

export  const  validateProduct = (product)=>{
    const schema = Joi.object({
        name:Joi.string().min(3).max(64).required(),
        description:Joi.string().max(256).required(),
        price:Joi.number().precision(2).min(0).required(),
        stock:Joi.number().min(0),
        category:Joi.joiObjectid().required(),
    })
    return schema.validate(product)
}