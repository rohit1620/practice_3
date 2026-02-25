require("dotenv").config();
const express=require("express");
const cors=require("cors");
const userRouter=require("./routes/userRoute");
// const productRouter=require("./routes/productRoute")

const app=express();

app.use(cors());
app.use(express.json());
app.use("/api/user",userRouter);
// app.use("/api/product",productRouter)

app.get("/",(req,res)=>{
    res.status(400).json({"msg":"This is home page"})
})

app.listen(3000,()=>{
    console.log("This is home page")
})