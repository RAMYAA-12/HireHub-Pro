const Recruiter = require("../models/recruiterModel");

exports.createJob = async (req, res) => {

    try {

        const {
            title,
            company,
            location,
            salary,
            description,
            skills
        } = req.body;

        await Recruiter.createJob(
            title,
            company,
            location,
            salary,
            description,
            skills,
            req.user.id
        );

        res.status(201).json({
            message: "Job Posted Successfully"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

exports.myJobs = async (req, res) => {

    try {

        const jobs =
        await Recruiter.getRecruiterJobs(req.user.id);

        res.json(jobs);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

exports.updateJob = async (req, res) => {

    try {

        const job =
        await Recruiter.getJobById(req.params.id);

        if (!job) {

            return res.status(404).json({
                message: "Job Not Found"
            });

        }

        if (job.posted_by !== req.user.id) {

            return res.status(403).json({
                message: "Unauthorized"
            });

        }

        const {
            title,
            company,
            location,
            salary,
            description,
            skills
        } = req.body;

        await Recruiter.updateJob(
            title,
            company,
            location,
            salary,
            description,
            skills,
            req.params.id
        );

        res.json({
            message: "Job Updated"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

exports.deleteJob = async (req, res) => {

    try {

        const job =
        await Recruiter.getJobById(req.params.id);

        if (!job) {

            return res.status(404).json({
                message: "Job Not Found"
            });

        }

        if (job.posted_by !== req.user.id) {

            return res.status(403).json({
                message: "Unauthorized"
            });

        }

        await Recruiter.deleteJob(req.params.id);

        res.json({
            message: "Job Deleted"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};