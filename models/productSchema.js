const mongoose=require("mongoose");

const productSchema=new mongoose.Schema({
    img_url:{
        type:"String",
        required
    },
     type:{
        type:"String",
        required
    },
     name:{
        type:"String",
        required
    },
     price:{
        type:"String",
        required
    },
})

const Product=mongoose.model("Product",productSchema);

module.exports=Product;