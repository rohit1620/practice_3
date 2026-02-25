
const register=async(req,res)=>{
    try {
        res.status(200).json({"msg":"register successfully"})
    } catch (error) {
        res.status(500).json({"msg":error})
    }
}


const login=async(req,res)=>{
    try {
        res.status(200).json({"msg":"login successfully"})
    } catch (error) {
        res.status(500).json({"msg":"internal error:",error})
    }
}

module.exports={register,login}