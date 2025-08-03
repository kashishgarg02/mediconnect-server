const { text } = require("express");
var path = require("path");
var UsercolRef = require("../Models/Usermodel")
// var UsercolRefdonor = require("../Models/donorModel")
const nodemailer = require('nodemailer');
var cloudinary = require("cloudinary").v2;

var jwt = require("jsonwebtoken");

cloudinary.config({
  cloud_name: 'dpbjjcvwh',
  api_key: '383546554852323',
  api_secret: 'laA7Sxz5ghc1fvZJ-fCD6wOBD-w' // Click 'View API Keys' above to copy your API secret
});


async function doSignup(req, resp) {

  console.log(req.body);
  var userCol = new UsercolRef(req.body);

  userCol.save().then((docu) => {
    resp.json({ status: true, msg: "Account created successfully! Welcome to MediConnect.", obj: docu });
  }).catch((err) => {
    resp.json({ status: false, msg: err.message });
  })

  // resp.send(req.query.txtEmail+"  "+req.query.txtPwd+" Signedup Successfully");

}

function dologin(req, resp) {
  UsercolRef.findOne({ email: req.body.email, password: req.body.password })
    .then((docu) => {
      if (docu != null) {
        let jtoken = jwt.sign({ uid: req.body.uid }, process.env.SEC_KEY, { expiresIn: "1h" });

        resp.json({ status: true, msg: docu.userType + " , Welcome back to MediConnect.", obj: docu, token: jtoken,userType: docu.userType });
      }
      else
        resp.json({ status: false, msg: "invalid id nd pwd" });
    })
    .catch((err) => {
      return resp.json({ status: false, msg: err.message });
    })
}

async function sendemail(req, resp) {
  const email = req.body.email;

  try {
    const user = await UsercolRef.findOne({ email });

    if (!user) {
      return resp.status(404).json({ status: false, msg: "User not found" });
    }

    // Configure the email transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "kkashishggarg123@gmail.com",
        pass: "rsahzzprbrycnlts",
      },
    });

    const mailOptions = {
      from: "kkashishggarg123@gmail.com",
      to: email,
      subject: "Your Meddiconnect Account Password",
      text: `Hi,Your Meddiconnect account password is: ${user.password}`,
    };

    await transporter.sendMail(mailOptions);
    resp.json({ status: true, msg: "Password has been sent to your email." });
  } catch (err) {
    console.error(err);
    resp.status(500).json({ status: false, msg: "Server error while sending email" });
  }
}

module.exports = { doSignup, dologin, sendemail }
