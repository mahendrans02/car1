const router = require("express").Router();
const {
  saveProfile,
  uploadKyc,
  getStatus,
  postRide,
  getMyRides
} = require("../controllers/driver.controller");

router.post("/profile", saveProfile);
router.post("/kyc", uploadKyc);
router.get("/status", getStatus);
router.post("/post-ride", postRide);
router.get("/rides", getMyRides);

module.exports = router;
