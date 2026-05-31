import mongoose from "mongoose";

const categorySchema = mongoose.Schema({
    name:{
        type:String,
        min:3,
        max:64,
        required:true
    },
    slug:{
        type:String,
        unique:true
    }
});

const Category = mongoose.model('Category',categorySchema);

export default Category;