const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "Pranit@16",
    database: "placement_portal"
});

db.connect((err) => {
    if (err) {
        console.log("Database Connection Failed");
        console.log(err);
    } else {
        console.log("MySQL Connected");
    }
});

app.get("/", (req, res) => {
    res.send("Placement Portal Server Running");
});

app.post("/register", (req, res) => {

    console.log(req.body);

    const {
        name,
        email,
        password,
        college,
        branch,
        percentage
    } = req.body;

    const sql = `
    INSERT INTO students
    (name,email,password,college,branch,percentage)
    VALUES (?,?,?,?,?,?)
    `;

    db.query(
        sql,
        [name, email, password, college, branch, percentage],
        (err, result) => {

            if (err) {
                console.log(err);
                return res.status(500).send("Error");
            }

            res.send("Registration Successful");
        }
    );
});

app.post("/login", (req, res) => {

    const { email, password } = req.body;

    const sql =
    "SELECT * FROM students WHERE email=? AND password=?";

    db.query(sql, [email, password], (err, result) => {

        if(err){
            res.send("Error");
        }
        else if(result.length > 0){
            res.send("Login Successful");
        }
        else{
            res.send("Invalid Email or Password");
        }

    });

});
app.listen(3000, () => {
    console.log("Server Running on Port 3000");
});