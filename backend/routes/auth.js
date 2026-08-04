const jwt=require("jsonwebtoken");

const authenticateToken=(req,res,next)=>{
    const authenticate=req.headers['authorization'];
    const token=authenticate && authenticate.split(" ")[1];
    if(!token){
        return res.status(400).json({message:"Authentication token required"})
    }
    jwt.verify(token,"tcmTM",(err,user)=>{
        if(err){
            return res.status(401).json(err);

        }
        req.user=user;
        next();
    });

};




module.exports=authenticateToken;