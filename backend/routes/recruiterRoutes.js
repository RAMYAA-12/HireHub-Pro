const express = require("express");

const router = express.Router();

const auth =
require("../middleware/authMiddleware");

const role =
require("../middleware/roleMiddleware");

const {

createJob,

myJobs,

updateJob,

deleteJob

} =
require("../controllers/recruiterController");

router.post(

"/jobs",

auth,

role("recruiter"),

createJob

);

router.get(

"/jobs",

auth,

role("recruiter"),

myJobs

);

router.put(

"/jobs/:id",

auth,

role("recruiter"),

updateJob

);

router.delete(

"/jobs/:id",

auth,

role("recruiter"),

deleteJob

);

module.exports = router;