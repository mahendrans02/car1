const express = require("express");
const cors = require("cors");

/* ROUTES */
const authRoutes = require("./routes/auth.routes");
const passengerRoutes = require("./routes/passenger.routes");
const driverRoutes = require("./routes/driver.routes");
const adminRoutes = require("./routes/admin.routes");
const rideRoutes = require("./routes/ride.routes");

const app = express();

/* MIDDLEWARE */
app.use(cors());
app.use(express.json());

/* BASE ROUTE */
app.get("/", (req, res) => {
  res.send("🚗 Car Pooling Backend Running...");
});

/* AUTH */
app.use("/api/auth", authRoutes);

/* PASSENGER */
app.use("/api/passenger", passengerRoutes);

/* DRIVER */
app.use("/api/driver", driverRoutes);

/* ADMIN */
app.use("/api/admin", adminRoutes);

/* RIDE + SOS */
app.use("/api/ride", rideRoutes);

/* SERVER START */
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
