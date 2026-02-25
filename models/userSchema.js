const mongoose=require("mongoose")

const userSchema=new mongoose.Schema({
    userName:{
        type:"String",
        required
    },
    email:{
        type:"String",
        required
    },
    phone:{
        type:"Number",
        required
    },
    password:{
        type:"String",
        required
    },
})

const User=mongoose.model("User",userSchema);

module.exports=User;