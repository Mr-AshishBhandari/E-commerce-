import { validateProduct } from "../validators/product.js";

import {getAllProduct,getProductById,createProduct,delProductById} from '../services/product.js'

import {getCategoryById} from '../services/category.js'



export const getAllProducts = async (req ,res)=>{
    const products = await getAllProduct();
    if (! products) return res.status(404).send({message:"Products not found"});
    
    return res.status(200).send(products)
}


export const getProduct = async (req ,res)=>{
    const product = await getProductById(req.params.id)
    if(!product) return res.status(404).send({message:"Products not found"});
    return res.status(200).send(product)
}

export const postProduct = async (req , res)=>{
    const {error ,value} = validateProduct(req.body)
    if(error) return res.status(400).send(error.details[0].message);

    const category = await getCategoryById(value.category)
    if(!category) return res.status(400).send({message:"Invalid Category"});

    const product = await createProduct(value);
    
    res.status(201).send(product)
}

export const deleteProduct = async (req , res)=>{
    const product = delProductById(req.params.id)
    if(!product) return res.status(404).send({message:"Product not found"})
    res.status(200).send(product)
}