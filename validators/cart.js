import Joi from "joi";
import joiObjectid from "joi-objectid";

export const validateCart= (cart) => {
    const schema = Joi.object({
        user:Joi.joiObjectid()
    })

    return schema.validate(cart)
}
