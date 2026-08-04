const express=require("express")
const conn=require("./conn/conn")
const app=express();
const PORT=1000;
require("dotenv").config();
conn();
const cors=require("cors");
const UserAPI=require("./routes/user");
const TaskAPI=require("./routes/task");
app.use(cors());
app.use(express.json()) ;
//if not included internal server error because is used in an Express.js application to enable middleware that automatically parses incoming requests with a JSON payload
// 

app.use("/api/v1",UserAPI);
// localhost:1000/api/v1/sign-in
app.use("/api/v2",TaskAPI);

app.use("/",(req,res)=>{
    res.send("hello from backend side")
});

app.listen(PORT,()=>{
    console.log(`server running at ${PORT}`)
})
