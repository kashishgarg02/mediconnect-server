// const { text } = require("express");
var path = require("path");
const { ObjectId } = require("mongodb");

var UsercolRefmed=require("../Models/medModel");
var UsercolRefdonor = require("../Models/donorModel")
var cloudinary = require("cloudinary").v2;
var UsercolRefequip= require("../Models/equipModel");

var jwt = require("jsonwebtoken");

cloudinary.config({
    cloud_name: 'dpbjjcvwh',
    api_key: '383546554852323',
    api_secret: 'laA7Sxz5ghc1fvZJ-fCD6wOBD-w' // Click 'View API Keys' above to copy your API secret
});


async function donorprofilesave(req, resp) {
  let fileName1 = "nopic.jpg";
  let fileName2 = "nopic.jpg";

  console.log(req.body);

  try {
    // Process first image
    if (req.files.aadharCard != null) {
      const uploadPath1 = path.join(__dirname, "..", "uploads", req.files.aadharCard.name);
      await req.files.aadharCard.mv(uploadPath1);

      const result1 = await cloudinary.uploader.upload(uploadPath1);
      fileName1 = result1.url;
      // console.log(fileName1);
      // console.log("aadhar card Uploaded ");
    }

    // Process second image
    if (req.files.profilePic != null) {
      const uploadPath2 = path.join(__dirname, "..", "uploads", req.files.profilePic.name);
      await req.files.profilePic.mv(uploadPath2);

      const result2 = await cloudinary.uploader.upload(uploadPath2);
      fileName2 = result2.url;

      // console.log(fileName2);
      // console.log("profile pic Uploaded");

    }

    // Add both image URLs to request body
    req.body.aadharCard = fileName1;
    req.body.profilePic = fileName2;

    const userCol = new UsercolRefdonor(req.body);
    const docu = await userCol.save();

    resp.json({ status: true, msg: "Profile saved successfully!", obj: docu });
  } catch (err) {
    resp.json({ status: false, msg: err.message });
  }
}

async function donorprofileupdate(req, resp) {
  let aadharURL = "nopic.jpg";
  let profileURL = "nopic.jpg";

  try {
    // Get existing record (to retain old image URLs if not replaced)
    const existingUser = await UsercolRefdonor.findOne({ emailid: req.body.emailid });
    if (!existingUser) {
      return resp.json({ status: false, msg: "User not found" });
    }

    // --- Aadhar Card Update ---
    if (req.files?.aadharCard) {
      const uniqueAadhar = Date.now() + "_" + req.files.aadharCard.name;
      const localAadharPath = path.join(__dirname, "..", "uploads", uniqueAadhar);
      await req.files.aadharCard.mv(localAadharPath);

      const uploadResult = await cloudinary.uploader.upload(localAadharPath);
      aadharURL = uploadResult.secure_url;

    } else {
      aadharURL = existingUser.aadharCard;
    }

    // --- Profile Pic Update ---
    if (req.files?.profilePic) {
      const uniqueProfile = Date.now() + "_" + req.files.profilePic.name;
      const localProfilePath = path.join(__dirname, "..", "uploads", uniqueProfile);
      await req.files.profilePic.mv(localProfilePath);

      const uploadResult = await cloudinary.uploader.upload(localProfilePath);
      profileURL = uploadResult.secure_url;

    } else {
      profileURL = existingUser.profilePic;
    }

    // Update request body with image URLs
    req.body.aadharCard = aadharURL;
    req.body.profilePic = profileURL;

    // Update DB
    const updateResult = await UsercolRefdonor.updateOne(
      { emailid: req.body.emailid },
      { $set: req.body }
    );

    resp.json({ status: true, msg: "Record Updated Successfully", obj: updateResult });

  } catch (err) {
    console.error("Update error:", err);
    resp.json({ status: false, msg: err.message });
  }
}

async function donorprofilesearch(req, resp) {
  try {
    const { emailid } = req.body;

    if (!emailid) {
      return resp.status(400).json({ status: false, msg: "Email is required" });
    }

    const donor = await UsercolRefdonor.findOne({ emailid: emailid });

    if (!donor) {
      return resp.json({ status: false, msg: "No record found with this email" });
    }

    // Optional: Just to make sure fields are valid strings or URLs
    const responseData = {
      emailid: donor.emailid,
      name: donor.name,
      gender: donor.gender,
      age: donor.age,
      address: donor.address,
      city: donor.city,
      contactNo: donor.contactNo,
      qualification: donor.qualification,
      occupation: donor.occupation,
      aadharCard: donor.aadharCard || null,   // will be a Cloudinary URL or fallback
      profilePic: donor.profilePic || null    // same here
    };

    return resp.json({ status: true, msg: "Donor found", data: responseData });

  } catch (err) {
    console.error("Search error:", err);
    resp.json({ status: false, msg: err.message });
  }
}


async function savemedicine(req, resp) {

    console.log(req.body);
    var userCol = new UsercolRefmed(req.body);

    userCol.save().then((docu) => {
        resp.json({ status: true, msg: "Medicine donation made available to public successfully! Thank you for your contribution.", obj: docu });
    }).catch((err) => {
        resp.json({ status: false, msg: err.message });
    })

    // resp.send(req.query.txtEmail+"  "+req.query.txtPwd+" Signedup Successfully");

}

async function updatemedicine(req, resp) {
    try {
        const result = await UsercolRefmed.updateOne(
            { _id: new ObjectId(req.body.id) },
            { $set: req.body }
        );

        resp.json({ status: true, msg: "Record Updated", obj: result });
    } catch (err) {
        resp.json({ status: false, msg: err.message });
    }
}


async function getMedicinesByEmail(req, resp) {
    const email = req.body.email;

    try {
        const medicines = await UsercolRefmed.find({ email });
        const equipments = await UsercolRefequip.find({ email });

        if (medicines.length > 0 || equipments.length > 0 ) {
            resp.json({ status: true, medicines ,equipments});
        } else {
            resp.json({ status: false, msg: "No medicines or equipments found for this email." });
        }
    } catch (err) {
        resp.json({ status: false, msg: err.message });
    }
}

async function deletemedicine(req, res) {
    const { id } = req.body;

    if (!id) {
        return res.status(400).json({ status: false, msg: "Medicine ID is required" });
    }

    try {
        const result = await UsercolRefmed.deleteOne({ _id: new ObjectId(id) });

        if (result.deletedCount === 0) {
            return res.json({ status: false, msg: "Medicine not found or already deleted" });
        }

        res.json({ status: true, msg: "Medicine deleted successfully" });
    } catch (err) {
        res.status(500).json({ status: false, msg: err.message });
    }
}

async function saveEquip(req,resp)
{
    let fileName="";
    if(req.files.equipmentPhoto!=null)
    {
        let path1=path.join(__dirname,"..","uploads",req.files.equipmentPhoto.name);
        req.files.equipmentPhoto.mv(path1);

        await cloudinary.uploader.upload(path1).then(function(picUrlResult){
            fileName=picUrlResult.url;   //will give u the url of ur pic on cloudinary server
            console.log(fileName);
            });

        console.log("File Uploaded Successfullyy");
         //filename=req.files.profilepic.name;
        //console.log("file uploaded successfully");
    }
    else
    fileName="nopic.jpg";

    req.body.equipmentPhoto=fileName;
    console.log(req.body)
    var userCol=new UsercolRefequip(req.body);

   userCol.save().then((docu)=>{
    resp.json({status:true,msg:"availed to public",obj:docu});
   }).catch((err)=>{
    resp.json({status:false,msg:err.message});
   })
}

async function delequip(req, res) {
    const { id } = req.body;

    if (!id) {
        return res.status(400).json({ status: false, msg: "Equipment ID is required" });
    }

    try {
        const result = await UsercolRefequip.deleteOne({ _id: new ObjectId(id) });

        if (result.deletedCount === 0) {
            return res.json({ status: false, msg: "Equipment not found or already deleted" });
        }

        res.json({ status: true, msg: "Equipment deleted successfully" });
    } catch (err) {
        res.status(500).json({ status: false, msg: err.message });
    }
}

module.exports={savemedicine,updatemedicine,getMedicinesByEmail,deletemedicine, donorprofilesave, donorprofileupdate, donorprofilesearch,saveEquip,delequip }