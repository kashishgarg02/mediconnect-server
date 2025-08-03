var express=require("express");

var dobj = require("../Controllers/Donorcontroller");
var validateObj=require("../config/Validate");



var appRouter=express.Router();

appRouter.post("/availmed",validateObj.validateTokenn2,dobj.savemedicine);
appRouter.post("/medicineupdate",validateObj.validateTokenn2,dobj.updatemedicine);
appRouter.post("/medicinesbyemail",validateObj.validateTokenn2,dobj.getMedicinesByEmail);
appRouter.post("/delmedicines",validateObj.validateTokenn2,dobj.deletemedicine);
appRouter.post("/donorpsave",validateObj.validateTokenn2,dobj.donorprofilesave);
appRouter.post("/donorpupdate",validateObj.validateTokenn2,dobj.donorprofileupdate);
appRouter.post("/donorpsearch",validateObj.validateTokenn2,dobj.donorprofilesearch);
appRouter.post("/saveEquip",validateObj.validateTokenn2,dobj.saveEquip);
appRouter.post("/delequipments",validateObj.validateTokenn2,dobj.delequip);





module.exports=appRouter;
