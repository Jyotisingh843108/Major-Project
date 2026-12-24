const express = require("express");
const app = express();
const Listing = require("./models/listing.js");
const path = require("path");
require("./init/db.js");


app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

app.get("/", (req, res) => {
    res.send("Hi, I am root");
});


app.get("/listings", async (req,res) =>{
   const allListings = await Listing.findAll({})
        res.render("listings/index.ejs",{allListings});
    });
    


// app.get("/testListing", async (req, res) => {
//     await Listing.create({
//         title: "My Villa",
//         description: "Beautiful villa near the beach",
//         image: "",
//         price: 5000,
//         location: "Goa",
//         country: "India"
//     })
//     console.log("New listing created");
//     res.send("success");
// })

app.listen(8080, () => {
    console.log("server is listening to port 8080");
});