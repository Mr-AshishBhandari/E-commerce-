import Category from "../models/category.js";

export const getAllCategory = async()=>{
    return await Category.find();
}
export const getCategoryById = async (id)=>{
    return await Category.findById(id)
}

export const  createCategory = async (category)=> {
    const data = new Category(category)
    await data.save()

    return data
}

export const delCategory = async(id)=>{
    return await Category.findByIdAndDelete(id)
}