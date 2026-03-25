const mongoose = require("mongoose");

const memberSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },

  isActive: { type: Boolean, default: true },

  role: {
    type: String,
    enum: ["MEMBER", "ADMIN"],
    default: "MEMBER"
  },

  isEligibleVoter: { type: Boolean, default: false },
  isEligibleToNominate: { type: Boolean, default: false },

  eligibleRoles: [{
    type: String,
    enum: ["PRESIDENT", "SECRETARY", "TREASURER"]
  }]
}, { timestamps: true });

module.exports = mongoose.model("Member", memberSchema);