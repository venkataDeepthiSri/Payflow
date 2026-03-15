const db = require("../config/db")

exports.createInvoice = (req,res)=>{
    const {user_id,amount,due_date} = req.body

    db.query(
        "INSERT INTO invoices(user_id,amount,status,due_date) VALUES(?,?,?,?)",
        [user_id,amount,"pending",due_date],
        (err,result)=>{
            if(err) return res.status(500).send(err)
            res.send("Invoice created")
        }
    )
}