import Joi from "joi";
import joiObjectid from 'joi-objectid'


export const validateReview=(data)=>{
    const schema = Joi.schema({
        user:Joi.joiObjectid().required(),
        product:Joi.string().required(),
        rating:Joi.number().min(0).max(5).required(),
        comment:Joi.string().required()
    })
    return schema.validate(data)
} 