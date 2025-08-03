var express=require("express");
var userroutes=require("./Routes/Userroutes")
var Donorroutes=require("./Routes/Donorroutes")
var needyroutes=require("./Routes/Needyroutes")
var fileuploader=require("express-fileupload");
let mongoose=require("mongoose");
const cors=require('cors');

var dotenv=require('dotenv');
 dotenv.config();
console.log(process.env.SEC_KEY);

var app=express();
app.use(fileuploader());
app.use(cors());
app.use(express.json());

app.listen(2005,()=>{
    console.log("server started at 2005");

 })

 let mondodbAtlasUrl="mongodb+srv://gargkashish910:Kashishgarg1234@cluster0.r4062ck.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
 mongoose.connect(mondodbAtlasUrl)
   .then(() => {
     console.log("Connected");
   })
   .catch((err) => {
     console.log(err.message);
   });

 app.use(express.urlencoded(true));
 app.use("/user",userroutes)
 app.use("/donor",Donorroutes)
 app.use("/needy",needyroutes)

 app.use("/",(req,resp)=>
{
    resp.send("welcome");
})