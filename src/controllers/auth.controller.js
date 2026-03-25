const Member = require("../models/member.model");
const Otp = require("../models/otp.model");
const generateToken = require("../utils/generateToken");

// SEND OTP
exports.sendOtp = async (req, res) => {
  const { email } = req.body;

  const member = await Member.findOne({ email });

  if (!member || !member.isActive) {
    return res.status(403).json({ message: "Not allowed" });
  }

  // delete old OTPs
  await Otp.deleteMany({ identifier: email });

  const otp = Math.floor(100000 + Math.random() * 900000);

  await Otp.create({
    identifier: email,
    otp,
    expiresAt: Date.now() + 5 * 60 * 1000
  });

  console.log("OTP:", otp); // for testing

  res.json({ message: "OTP sent successfully" });
};

// VERIFY OTP
exports.verifyOtp = async (req, res) => {
  const { email, otp } = req.body;

  const record = await Otp.findOne({ identifier: email, otp });

  if (!record || record.expiresAt < Date.now()) {
    return res.status(400).json({ message: "Invalid OTP" });
  }

  const member = await Member.findOne({ email });

  if (!member) {
    return res.status(404).json({ message: "Member not found" });
  }

  // delete OTP after use
  await Otp.deleteOne({ _id: record._id });

  const token = generateToken({
    id: member._id,
    role: member.role
  });

  res.json({ token });
};