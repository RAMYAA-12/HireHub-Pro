const Job = require("../models/jobModel");

exports.getJobs = async (req, res) => {

    try {

        const jobs = await Job.getAllJobs();

        res.json(jobs);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

exports.getJob = async (req, res) => {

    try {

        const job = await Job.getJobById(req.params.id);

        if (!job) {

            return res.status(404).json({
                message: "Job not found"
            });

        }

        res.json(job);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};