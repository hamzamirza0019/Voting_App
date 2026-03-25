const electionSchema = new mongoose.Schema({
  name: String,

  currentPhase: {
    type: String,
    enum: ["PRESIDENT", "SECRETARY", "TREASURER", "COMPLETED"],
    default: "PRESIDENT"
  },

  isActive: { type: Boolean, default: true },

  startDate: Date,
  endDate: Date
}, { timestamps: true });

module.exports = mongoose.model("Election", electionSchema);