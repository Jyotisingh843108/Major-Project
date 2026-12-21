const express = require("express");
const app = express();
const mysql = require("mysql2");

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    database: "Wanderlust",
    password: "root"
});

connection.connect((err) => {
    if (err) {
        console.log(err);
    } else {
        console.log("Connected to DB");
    }
});


app.get("/", (req,res) => {
    res.send("Hi, I am root");
});

app.listen(8080, ()=>{
    console.log ("server is listening to port 8080");
} );