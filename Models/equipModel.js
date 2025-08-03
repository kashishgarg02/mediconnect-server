var mongoose = require("mongoose");

var equipObj = {
    email: { type: String},
    equipmentName: String,
    manufacturer: String,
    model: String,
    purchaseDate: Date,
    condition: String,
    equipmentPhoto: String,
    otherInfo: String,
}

var ver = {
    versionKey: false, // to avoid __v field in table come by default
};

var schema = new mongoose.Schema(equipObj, ver);
var UsercolRefequip = mongoose.model("equipments", schema);

module.exports = UsercolRefequip;