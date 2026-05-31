import Review from "../models/review.js";

export const getProductReview = async (productId) => {
  return await Review.find({ product: productId })
    .populate("Product", "name price")
    .populate("User", "name");
};


export const createProductReview = async (productId , value)=>{
    const review = new Review({
            ...value,
            product: productId
    })
    await review.save();
    return review
}