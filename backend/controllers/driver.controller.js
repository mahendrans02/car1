let driverApproved = false;
let rides = [];

exports.saveProfile = (req, res) => {
  res.json({ success: true });
};

exports.uploadKyc = (req, res) => {
  driverApproved = false; // waiting admin
  res.json({ success: true, status: "PENDING" });
};

exports.getStatus = (req, res) => {
  res.json({ approved: driverApproved });
};

// (Admin will toggle this in Phase 4)
exports._approveDriver = () => {
  driverApproved = true;
};

exports.postRide = (req, res) => {
  const ride = {
    id: Date.now(),
    ...req.body,
    booked: 0
  };
  rides.push(ride);
  res.json({ success: true });
};

exports.getMyRides = (req, res) => {
  res.json(rides);
};
