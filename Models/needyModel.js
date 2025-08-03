var mongoose = require("mongoose");

var nedpObj={
    email:{type:String,required:true, index:true, unique:true},
    contact: Number,
    aadharFront: String,
    aadharBack: String,
    fullName: String,
    dob: Date,
    gender: String,
    address: String

}

var ver={
    versionKey:false,
    // to avoid __v field in table come by default
};

var schema= new mongoose.Schema(nedpObj,ver);
var UsercolRefneedy=mongoose.model("needyprofile",schema);

module.exports=UsercolRefneedy;
