import Joi from "joi";

export const ValidateCategory= (category) => {
    const schema = Joi.object({
        name:Joi.string().min(3).max(64).required(),
    });

    return schema.validate(category)
}