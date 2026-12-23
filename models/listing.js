const { DataTypes } = require("sequelize");
const sequelize = require("../init/db");

const Listing = sequelize.define("Listing", {
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },

    description: {
        type: DataTypes.TEXT
    },

    image: {
        type: DataTypes.JSON,
        allowNull: true
    },

    price: {
        type: DataTypes.FLOAT
    },

    location: {
        type: DataTypes.STRING
    },

    country: {
        type: DataTypes.STRING
    }
}, {
    tableName: "listings",
    timestamps: false
});

module.exports = Listing;