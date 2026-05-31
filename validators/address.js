import Joi from "joi";

export const validateAddress = (data)=>{
    const schema = Joi.object({
        contact:Joi.string().required(),
        city:Joi.string().required(),
        postalCode:Joi.number().max(99999).required(),
        street:Joi.string().required()
    })
    return schema.validate(data)
}