require("dotenv").config();

const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {

    res.json({
        message: "HireHub API Running"
    });

});

const jobRoutes =
require("./routes/jobRoutes");

const applicationRoutes =
require("./routes/applicationRoutes");

app.use("/uploads",
express.static("uploads"));

app.use("/api/jobs",
jobRoutes);

app.use("/api/applications",
applicationRoutes);

app.use("/api/auth", authRoutes);

const recruiterRoutes =
require("./routes/recruiterRoutes");

app.use(
"/api/recruiter",
recruiterRoutes
);

const adminRoutes=require("./routes/adminRoutes");
app.use(
"/api/admin",
adminRoutes
);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(`Server running on ${PORT}`);

});
