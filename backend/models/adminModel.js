const db = require("../config/db");

// Users
exports.getAllUsers = async () => {
    const [rows] = await db.execute(
        "SELECT id,name,email,role,created_at FROM users ORDER BY created_at DESC"
    );
    return rows;
};

exports.deleteUser = async (id) => {
    await db.execute(
        "DELETE FROM users WHERE id=?",
        [id]
    );
};

// Jobs
exports.getAllJobs = async () => {
    const [rows] = await db.execute(`
        SELECT
        jobs.*,
        users.name AS recruiter
        FROM jobs
        JOIN users
        ON jobs.posted_by=users.id
        ORDER BY jobs.created_at DESC
    `);

    return rows;
};

exports.deleteJob = async(id)=>{
    await db.execute(
        "DELETE FROM jobs WHERE id=?",
        [id]
    );
};

// Applications
exports.getApplications = async()=>{

const [rows]=await db.execute(`

SELECT

applications.id,

users.name,

jobs.title,

applications.status,

applications.created_at

FROM applications

JOIN users
ON users.id=applications.candidate_id

JOIN jobs
ON jobs.id=applications.job_id

ORDER BY applications.created_at DESC

`);

return rows;

};