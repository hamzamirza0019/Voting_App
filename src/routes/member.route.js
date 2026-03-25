const express = require("express");
const router = express.Router();

const auth = require("../middlewares/auth.middleware");
const admin = require("../middlewares/admin.middleware");

const {
  addMember,
  getMembers,
  toggleMember,
  setEligibility
} = require("../controllers/member.controller");

router.post("/", auth, admin, addMember);
router.get("/", auth, admin, getMembers);
router.patch("/:id/toggle", auth, admin, toggleMember);
router.patch("/:id/eligibility", auth, admin, setEligibility);

module.exports = router;