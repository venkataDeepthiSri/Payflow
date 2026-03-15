const bcrypt = require("bcryptjs")
const db = require("../config/db")

exports.register = (req,res)=>{
    const {name,email,password} = req.body

    const hash = bcrypt.hashSync(password,10)

    db.query(
        "INSERT INTO users(name,email,password) VALUES(?,?,?)",
        [name,email,hash],
        (err,result)=>{
            if(err) return res.status(500).send(err)
            res.send("User registered")
        }
    )
}