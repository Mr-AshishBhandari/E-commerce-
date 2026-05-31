import { validateReview } from "../validators/review.js";
import {getProductById} from '../services/product.js'
import { getProductReview, createProductReview } from "../services/review.js";

export const getReview = async (req ,res )=>{
    const review = getProductReview(req.params.productId)
    if(! review) return res.status(404).send({message:"Review not found"})

    return res.status(200).send(review)
}

export const postReview = async (req, res)=>{
    const product = getProductById(req.params.productId)
    if(!product) return res.status(404).send({message:"Product not found"})

    const {error , value} = validateReview(req.body)
    if(error) return res.status(400).send(error.details[0].message);

    const review = createProductReview(product._id , value);

    return res.status(201).send(review)
}