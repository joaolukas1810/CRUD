import mysql from 'mysql2/promise.js';

const conection = mysql.createPool({
    host: "localhost",
    "port": 3306,
    "user": "root",
    "password": "",
    "database": "testcrud"
})

export default conection;
