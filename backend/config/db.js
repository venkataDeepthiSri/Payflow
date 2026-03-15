const mysql = require("mysql2")

const db = mysql.createConnection({
host:"localhost",
user:"root",
password:"Deepu@2006",
database:"payflow"
})

module.exports = db