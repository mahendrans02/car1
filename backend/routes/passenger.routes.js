const router = require("express").Router();
const {
  savePassenger,
  sendEmailOtp,
  verifyEmailOtp,
  searchRides,
} = require("../controllers/passenger.controller");

router.post("/save", savePassenger);
router.post("/send-email-otp", sendEmailOtp);
router.post("/verify-email-otp", verifyEmailOtp);
router.post("/search-rides", searchRides);

module.exports = router;
