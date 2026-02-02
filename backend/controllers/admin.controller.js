const driverController = require("./driver.controller");

let pendingDrivers = [
  { id: 1, name: "Ravi", status: "PENDING" }
];

let sosAlerts = [];

exports.getDashboard = (req, res) => {
  res.json({
    passengers: 25,
    drivers: 10,
    activeRides: 4,
    pendingKyc: pendingDrivers.length,
    sos: sosAlerts.length
  });
};

exports.getPendingKyc = (req, res) => {
  res.json(pendingDrivers);
};

exports.approveDriver = (req, res) => {
  driverController._approveDriver();
  pendingDrivers = [];
  res.json({ success: true });
};

exports.getAllRides = (req, res) => {
  res.json(require("./driver.controller").rides || []);
};

exports.blockUser = (req, res) => {
  res.json({ success: true });
};

exports.getSosAlerts = (req, res) => {
  res.json(sosAlerts);
};
