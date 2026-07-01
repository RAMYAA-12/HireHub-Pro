const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
    getJobs,
    getJob
} = require("../controllers/jobController");

router.get("/", auth, getJobs);

router.get("/:id", auth, getJob);

module.exports = router;