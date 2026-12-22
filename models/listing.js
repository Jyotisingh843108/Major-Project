const { DataTypes } = require("sequelize");
const sequelize = require("../db");

const Listing = sequelize.define("Listing", {
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },

    description: {
        type: DataTypes.TEXT
    },

    image: {
        type: DataTypes.STRING,
        set(value) {
            this.setDataValue(
                "image",
                value === ""
                    ? "https://unsplash.com/photos/black-wooden-house-with-brick-chimney-e0NAG5JFCdE"
                    : value
            );
        }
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