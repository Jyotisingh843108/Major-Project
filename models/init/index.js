
const sequelize = require("../../db");
const initData = require("./data");
const Listing = require("../../models/listing.js");

const initDB = async () => {
    try {
        await sequelize.sync();

        await Listing.destroy({
            where: {}
        });

        await Listing.bulkCreate(initData.data);

        console.log("Data was initialized");
    } catch (err) {
        console.log(err);
    } finally {
        await sequelize.close();
    }
};

initDB();
