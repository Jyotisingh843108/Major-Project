const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("Wanderlust", "root", "root", {
    host: "localhost",
    dialect: "mysql"
});

sequelize.authenticate()
    .then(() => {
        console.log("Connected to DB");
    })
    .catch((err) => {
        console.log(err);
    });

module.exports = sequelize;