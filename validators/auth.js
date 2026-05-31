import Joi from "joi";

export const validateRegister = (data)=>{
    const schema = Joi.object({
        name:Joi.string().min(3).required(),
        email:Joi.required().email(),
        password:Joi.string().min(8).max(64).required()
    })
    return schema.validate(data)
}

export const validateLogin = (data) =>{
    const schema = Joi.object({
        email:Joi.required().email(),
        password:Joi.string().min(8).max(64).required()
    })
    return schema.validate(data)
}