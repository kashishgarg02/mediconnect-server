var mongoose = require("mongoose");

var donorObj={
    emailid:{type:String,require:true, index:true, unique:true},
    name: String,
    gender:String,
    age:Number,
    address:String,
    city:String,
    contactNo:Number,
    qualification:String,
    occupation:String,
    aadharCard:String,
    profilePic:String,

    
}
var ver={
    versionKey:false,
    // to avoid __v field in table come by default
};
var schema= new mongoose.Schema(donorObj,ver);
var UsercolRefdonor=mongoose.model("collectiondonor",schema);

module.exports=UsercolRefdonor;
