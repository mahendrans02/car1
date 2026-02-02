const router = require("express").Router();
const {
  startRide,
  endRide,
  sendSos,
  saveContacts
} = require("../controllers/ride.controller");

router.post("/start", startRide);
router.post("/end", endRide);
router.post("/sos", sendSos);
router.post("/contacts", saveContacts);

module.exports = router;
