const db = require("../config/db");

exports.dashboard = async()=>{

const [[users]]=await db.execute(
"SELECT COUNT(*) total FROM users"
);

const [[jobs]]=await db.execute(
"SELECT COUNT(*) total FROM jobs"
);

const [[applications]]=await db.execute(
"SELECT COUNT(*) total FROM applications"
);

const [[selected]]=await db.execute(
"SELECT COUNT(*) total FROM applications WHERE status='Selected'"
);

return{

users:users.total,

jobs:jobs.total,

applications:applications.total,

selected:selected.total

};

};