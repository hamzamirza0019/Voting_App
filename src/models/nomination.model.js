const nominationSchema = new mongoose.Schema({
  memberId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Member"
  },

  electionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Election"
  },

  role: {
    type: String,
    enum: ["PRESIDENT", "SECRETARY", "TREASURER"]
  },

  approved: { type: Boolean, default: false }

}, { timestamps: true });

module.exports = mongoose.model("Nomination", nominationSchema);