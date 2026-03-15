const db = require("../config/db")

exports.payInvoice = (req,res)=>{
    const {invoice_id,user_id} = req.body

    db.query(
        "INSERT INTO transactions(invoice_id,user_id,payment_method,status) VALUES(?,?,?,?)",
        [invoice_id,user_id,"card","success"],
        (err,result)=>{
            if(err) return res.status(500).send(err)

            db.query(
                "UPDATE invoices SET status='paid' WHERE id=?",
                [invoice_id]
            )

            res.send("Payment successful")
        }
    )
}