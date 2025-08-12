const express = require ("express")
const app = express()
app.use(express.json())
const PORT = 2323
const db = require("mysql2")

const sql = db.createConnection({
    database: "thecurve",
    user:"root",
    password:"root"
})
sql.connect((err)=>{
    if (err) {
        console.log("unable to connect to db beacause +err.message")
    }else{
        console.log("Mysql Connection established")
    }
})

//  Create a user 
app.post("/student",(req,res)=>{
    try {
        const query = `insert into thecurve.studenttable(fullname,email,address,stack) values( ?,?,?,?)`

        const {fullName,email,address,stack} = req.body

        sql.query(query,[fullName,email,address,stack],(err,result)=>{
            if(err){
                console.log(err.sqlmessage)
                res.status(400).json({errror:err.sqlMessage})
            } else {
                return res.status(200).json({
                    message:"new user created"
                })
            }
        })
    } catch (error) {
        res.status(500).json({
            message: "Internal server error",
            error: error.message
        })
    }
})


app.get("/student",(req,res)=>{
    try {
        const query = "SELECT * FROM thecurve.studenttable"
        sql.query(query,(err,result)=>{
            if (err) {
                res.status(400).json({message:err.sqlMessage})
            } else {
                res.status(200).json({
                    message: "internal server error",
                    error:error.message
                }) 
            
            }
        })
    }   catch (error) {
        res.status(500).json({
            message: "Internal server error",
            error: error.message
        })
    } 
})
// Get one 
app.get("/student/:userinfo",(req,res)=>{

    const{userinfo} = req.params
    const query = `select * from thecurve.studenttable where id = ${userinfo}`

    sql.query(query,(err,result)=>{
        if (err) {
            res.status(400).json({message:err.sqlMessage})
        }else{
            res.status(200).json({
                message:"kindly find below the student with the above id"
            })
        }
    })
// 
app.put("/student/:id",(req,res)=>{
    try {
        const query = `UPDATE thecurve.studenttable set fullName =?, email = ? WHERE id =${req.params.id}`
        console.log(query)
        sql.query(query,[req.body.fullName,req.body,email],(err)=>{
            if (err) {
                console.log(err.sqlMessage)
                return res.status(400).json({message:err.sqlMessage})
            }

            res.status(200).json({message:"update successfully"})
        })
    } catch (error) {
        req.status(500).json({
            message:"internal server error",
            error:error.message
        })
    }

})
})
//  delete user 
app.delete("/student/:userinfo", (req, res) => {
    const { userinfo } = req.params;
    const query = `DELETE FROM thecurve.studenttable WHERE id = ?`;

    sql.query(query, [userinfo], (err) => {
        if (err) {
            res.status(400).json({ message: err.sqlMessage });
        } else {
            res.status(200).json({ message: `Student with ID ${userinfo} deleted successfully` });
        }
    });
});
