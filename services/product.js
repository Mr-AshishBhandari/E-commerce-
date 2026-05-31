import Product from "../models/product.js";

export const getAllProduct = async ()=>{
    return await Product.find()
}

export const getProductById = async (id)=>{
    return  await Product.findById(id)
}

export const createProduct = async (value)=>{
    const product = new Product(value);
    await product.save();
    return product
}

export const delProductById = async (id)=>{
    return Product.findByIdAndDelete(id)
}