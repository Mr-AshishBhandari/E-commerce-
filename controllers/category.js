import { ValidateCategory } from "../validators/category.js";
import { createCategory,getAllCategory,delCategory} from "../services/category.js";

import slug from 'slug';

export const getCategory = async(req,res)=>{
    const categroy = await getAllCategory()
    res.status(200).send(categroy)
}

export const postCategroy = async (req, res) =>{
    const {error , value} = ValidateCategory(req.body);
    if(error) return res.status(400).send(error.details[0].message)

    const categroy = await createCategory({
        name:req.body.name,
        slug:slug(req.body.name)
    })

    return res.status(201).send(categroy);
}

export const deleteCategory = async(req,res)=>{
    const category = delCategory(req.params.id)
    if (!category) return res.status(404).send({message:'Category not found'})
    res.status(200).send(category)
}

