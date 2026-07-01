const Application =
require("../models/applicationModel");

exports.apply = async (req, res) => {

    try {

        const { jobId } = req.body;

        const resume = req.file.filename;

        await Application.applyJob(

            jobId,

            req.user.id,

            resume

        );

        res.json({
            message: "Applied Successfully"
        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

exports.myApplications = async (
    req,
    res
) => {

    try {

        const apps =
        await Application.getApplications(
            req.user.id
        );

        res.json(apps);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};