let OTP = "123456"; // mocked OTP

exports.sendOtp = (req, res) => {
  const { phone } = req.body;
  console.log("OTP sent to:", phone, OTP);
  res.json({ success: true, message: "OTP sent" });
};

exports.verifyOtp = (req, res) => {
  const { otp, role } = req.body;

  if (otp === OTP) {
    return res.json({
      success: true,
      role,
      token: "dummy-jwt-token",
    });
  }
  res.status(401).json({ success: false, message: "Invalid OTP" });
};

exports.adminLogin = (req, res) => {
  const { username, password } = req.body;

  if (username === "admin" && password === "admin123") {
    return res.json({
      success: true,
      role: "admin",
      token: "admin-token",
    });
  }

  res.status(401).json({ success: false, message: "Invalid Admin Login" });
};
