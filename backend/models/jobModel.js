const db = require("../config/db");

exports.getAllJobs = async () => {

    const [rows] = await db.execute(
        "SELECT * FROM jobs ORDER BY created_at DESC"
    );

    return rows;

};

exports.getJobById = async (id) => {

    const [rows] = await db.execute(
        "SELECT * FROM jobs WHERE id=?",
        [id]
    );

    return rows[0];

};