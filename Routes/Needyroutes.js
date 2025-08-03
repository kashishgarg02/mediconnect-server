var express=require("express");

var obj = require("../Controllers/Needycontroller");
var validateObj=require("../config/Validate");

var appRouter=express.Router();

appRouter.post("/upload-front",obj.uploadFront);
appRouter.post("/upload-back",obj.uploadBack);
appRouter.post("/save",validateObj.validateTokenn2,obj.saveNeedy);
appRouter.post("/fetch",validateObj.validateTokenn2,obj.fetchNeedy);
appRouter.post("/find-meds",validateObj.validateTokenn2,obj.findmed);
appRouter.post("/details",validateObj.validateTokenn2,obj.donordetail);
appRouter.post("/find-equip",validateObj.validateTokenn2,obj.findequip);
appRouter.post("/details",validateObj.validateTokenn2,obj.equipdetail);



module.exports=appRouter;