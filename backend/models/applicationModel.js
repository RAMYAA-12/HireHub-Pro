const db = require("../config/db");

exports.applyJob = async (
    jobId,
    candidateId,
    resume
) => {

    const sql = `
    INSERT INTO applications
    (job_id,candidate_id,resume)
    VALUES (?,?,?)
    `;

    await db.execute(sql, [

        jobId,

        candidateId,

        resume

    ]);

};

exports.getApplications = async (
    candidateId
) => {

    const sql = `

SELECT
applications.id,
jobs.title,
jobs.company,
applications.status,
applications.resume,
applications.created_at

FROM applications

JOIN jobs

ON applications.job_id=jobs.id

WHERE candidate_id=?

ORDER BY applications.created_at DESC

`;

    const [rows] = await db.execute(
        sql,
        [candidateId]
    );

    return rows;

};