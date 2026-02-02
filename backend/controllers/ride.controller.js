let activeRide = false;
let emergencyContacts = [];
let sosAlerts = [];

exports.startRide = (req, res) => {
  activeRide = true;
  res.json({ active: true });
};

exports.endRide = (req, res) => {
  activeRide = false;
  res.json({ active: false });
};

exports.saveContacts = (req, res) => {
  emergencyContacts = req.body.contacts;
  res.json({ success: true });
};

exports.sendSos = (req, res) => {
  if (!activeRide) {
    return res.status(400).json({ message: "Ride not active" });
  }

  sosAlerts.push({
    time: new Date(),
    location: "Live Location (Mock)",
    contacts: emergencyContacts
  });

  res.json({ success: true });
};
