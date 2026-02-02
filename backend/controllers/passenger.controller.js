let EMAIL_OTP = "654321";

exports.savePassenger = (req, res) => {
  res.json({ success: true });
};

exports.sendEmailOtp = (req, res) => {
  console.log("Email OTP:", EMAIL_OTP);
  res.json({ success: true });
};

exports.verifyEmailOtp = (req, res) => {
  if (req.body.otp === EMAIL_OTP) {
    return res.json({ success: true });
  }
  res.status(400).json({ success: false });
};

exports.searchRides = (req, res) => {
  res.json([
    {
      id: 1,
      driver: "Ravi",
      price: 450,
      rating: 4.6,
      seats: 3,
      ac: true,
      femaleOnly: false,
      smoke: false,
      alcohol: false,
    },
    {
      id: 2,
      driver: "Anitha",
      price: 400,
      rating: 4.9,
      seats: 2,
      ac: false,
      femaleOnly: true,
      smoke: false,
      alcohol: false,
    },
  ]);
};
