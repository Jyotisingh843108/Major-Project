const express = require("express");
const app = express();
const Listing = require("./models/listing.js");
const path = require("path");
const methodOverride = require("method-override");
require("./init/db.js");



app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
// app.use(bodyParser.json());
app.use(express.urlencoded({extended:true}));
app.use(methodOverride ("_method"));

app.get("/", (req, res) => {
    res.send("Hi, I am root");
});

//Index Route
app.get("/listings", async (req,res) =>{
   const allListings = await Listing.findAll({})
        res.render("listings/index.ejs",{allListings});
    });
    

 //New Route

app.get("/listings/New", (req,res) =>{
    res.render("listings/new.ejs")
})

//Show Route

app.get("/listings/:id", async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findByPk(id);
    res.render("listings/show.ejs", { listing });
});

//create Route

app.post("/listings", async(req,res) =>{
    //let {title,description,image,price,country,location} = req.body;
    const newlisting= new Listing ( req.body.listing);
    await newlisting.save();
    res.redirect("/listings");
});

// Edit route

app.get("/listings/:id/edit", async (req,res) =>{
    let {id} = req.params;
    const listing = await Listing.findByPk(id);
    res.render("listings/edit.ejs",{listing});
});

// update route

app.put("/listings/:id", async (req,res) =>{
    let {id} = req.params;
    await Listing.update(req.body.listing,{where:{id:id}});
    res.redirect(`/listings/${id}`);
})

// delete route

// app.delete("/listings/:id", async (req,res) =>{
//     let {id} = req.params;
//    let deletedListings =  await Listing.destroy({where: {id:id} });
//    console.log("deleted listing")
//    res.redirect("/listings");
// })

app.delete("/listings/:id", async (req, res) => {
    let { id } = req.params;
    let deletedListings = await Listing.findByPk(id);
    console.log(deletedListings);
    await Listing.destroy({ where: { id: id } });
    console.log("deleted listing");
    res.redirect("/listings");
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