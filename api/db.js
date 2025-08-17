import mysql from 'mysql2';

export const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "ElS4@2006NtSnoopY",
    database: "ReactCRUD"
})