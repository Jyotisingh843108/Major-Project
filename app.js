const express = require("express");
const app = express();
const Listing = require("./Models/listing.js");
const sequelize = require("./db");

sequelize.sync()
    .then(() => {
        console.log("Table created successfully");
    })
    .catch((err) => {
        console.log(err);
    });

app.get("/", (req, res) => {
    res.send("Hi, I am root");
});

app.get("/testListing", async (req, res) => {
    await Listing.create({
        title: "My Villa",
        description: "Beautiful villa near the beach",
        image: "",
        price: 5000,
        location: "Goa",
        country: "India"
    })
    console.log("New listing created");
    res.send("success");
})

app.listen(8080, () => {
    console.log("server is listening to port 8080");
});