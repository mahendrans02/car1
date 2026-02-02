const router = require("express").Router();
const {
  getDashboard,
  getPendingKyc,
  approveDriver,
  getAllRides,
  blockUser,
  getSosAlerts
} = require("../controllers/admin.controller");

router.get("/dashboard", getDashboard);
router.get("/kyc", getPendingKyc);
router.post("/approve-driver", approveDriver);
router.get("/rides", getAllRides);
router.post("/block-user", blockUser);
router.get("/sos", getSosAlerts);

module.exports = router;
