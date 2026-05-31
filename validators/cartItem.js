import Joi from "joi";
import joiObjectid from "joi-objectid";

export const validateCartItem= (cartItem)=>{
    const schema = Joi.object({
        cart:Joi.joiObjectid(),
        product:Joi.joiObjectid().required(),
        quantity:Joi.number().min(1).required
    })

    return schema.validate(cartItem)
}