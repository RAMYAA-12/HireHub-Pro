const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const upload =
require("../middleware/uploadMiddleware");

const {

apply,

myApplications

} =
require("../controllers/applicationController");

router.post(

"/apply",

auth,

upload.single("resume"),

apply

);

router.get(

"/my",

auth,

myApplications

);

module.exports = router;