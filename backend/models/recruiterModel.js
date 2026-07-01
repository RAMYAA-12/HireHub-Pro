const db = require("../config/db");

exports.createJob = async (
    title,
    company,
    location,
    salary,
    description,
    skills,
    recruiterId
) => {

    const sql = `
    INSERT INTO jobs
    (title,company,location,salary,description,skills,posted_by)
    VALUES (?,?,?,?,?,?,?)
    `;

    const [result] = await db.execute(sql, [
        title,
        company,
        location,
        salary,
        description,
        skills,
        recruiterId
    ]);

    return result;
};

exports.getRecruiterJobs = async (recruiterId) => {

    const [rows] = await db.execute(
        "SELECT * FROM jobs WHERE posted_by=? ORDER BY created_at DESC",
        [recruiterId]
    );

    return rows;
};

exports.getJobById = async (jobId) => {

    const [rows] = await db.execute(
        "SELECT * FROM jobs WHERE id=?",
        [jobId]
    );

    return rows[0];
};

exports.updateJob = async (
    title,
    company,
    location,
    salary,
    description,
    skills,
    id
) => {

    const sql = `
    UPDATE jobs
    SET
    title=?,
    company=?,
    location=?,
    salary=?,
    description=?,
    skills=?
    WHERE id=?
    `;

    await db.execute(sql, [
        title,
        company,
        location,
        salary,
        description,
        skills,
        id
    ]);
};

exports.deleteJob = async (id) => {

    await db.execute(
        "DELETE FROM jobs WHERE id=?",
        [id]
    );

};