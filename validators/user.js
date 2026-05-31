import Joi from "joi";

export const validateUser=(user)=>{
    const schema = Joi.object({
        name:Joi.string().min(3).max(64).required(),
        email:Joi.string().required().email(),
        password:Joi.string().min(8).max(64).required(),
    })
    return schema.validate(user)
}