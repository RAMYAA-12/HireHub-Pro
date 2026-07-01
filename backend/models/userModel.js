const db = require("../config/db");

const createUser = async (name, email, password, role) => {
    const sql =
        "INSERT INTO users (name,email,password,role) VALUES (?,?,?,?)";

    const [result] = await db.execute(sql, [
        name,
        email,
        password,
        role
    ]);

    return result;
};

const findByEmail = async (email) => {
    const sql = "SELECT * FROM users WHERE email=?";

    const [rows] = await db.execute(sql, [email]);

    return rows[0];
};

const findById = async (id) => {
    const sql = "SELECT id,name,email,role FROM users WHERE id=?";

    const [rows] = await db.execute(sql, [id]);

    return rows[0];
};

module.exports = {
    createUser,
    findByEmail,
    findById
};