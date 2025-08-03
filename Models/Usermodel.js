var mongoose = require("mongoose");

var userObj={
    email:{type:String,required:true, index:true, unique:true},
    password: String,
    userType: {type:String}
}

var ver={
    versionKey:false,
    // to avoid __v field in table come by default
};
var schema= new mongoose.Schema(userObj,ver);
var UsercolRef=mongoose.model("UserSignup",schema);

module.exports=UsercolRef;