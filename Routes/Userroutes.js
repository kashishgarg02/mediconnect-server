var express=require("express");

var obj=require("../Controllers/Usercontroller");


var appRouter=express.Router();

appRouter.post("/signup",obj.doSignup);
appRouter.post("/login",obj.dologin);
appRouter.post("/email",obj.sendemail);

module.exports=appRouter; 