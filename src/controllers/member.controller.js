const Member = require("../models/member.model");

// ➕ Add Member
exports.addMember = async (req, res) => {
  const { name, email } = req.body;

  const exists = await Member.findOne({ email });
  if (exists) {
    return res.status(400).json({ message: "Member already exists" });
  }

  const member = await Member.create({
    name,
    email
  });

  res.json(member);
};

// 📋 Get All Members
exports.getMembers = async (req, res) => {
  const members = await Member.find();
  res.json(members);
};

// 🔄 Activate / Deactivate Member
exports.toggleMember = async (req, res) => {
  const { id } = req.params;

  const member = await Member.findById(id);
  if (!member) {
    return res.status(404).json({ message: "Member not found" });
  }

  member.isActive = !member.isActive;
  await member.save();

  res.json(member);
};

// 🎯 Set Eligibility
exports.setEligibility = async (req, res) => {
  const { id } = req.params;
  const { isEligibleVoter, isEligibleToNominate, eligibleRoles } = req.body;

  const member = await Member.findById(id);
  if (!member) {
    return res.status(404).json({ message: "Member not found" });
  }

  member.isEligibleVoter = isEligibleVoter;
  member.isEligibleToNominate = isEligibleToNominate;
  member.eligibleRoles = eligibleRoles;

  await member.save();

  res.json(member);
};