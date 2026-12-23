const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("Wanderlust", "root", "root", {
    host: "localhost",
    dialect: "mysql"
});

sequelize.authenticate()
    .then(async () => {
        console.log("Connected to DB");
        await sequelize.sync();
         console.log("DB synced");
    })
    .catch((err) => {
        console.log(err);
    });

module.exports = sequelize;