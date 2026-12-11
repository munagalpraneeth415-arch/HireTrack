const path = require("path");
const mongoose = require("mongoose");

require("dotenv").config({
    path: path.join(__dirname, "../.env.test"),
    override: true,
    quiet: true
});

const connectTestDB = async () => {
    if (process.env.NODE_ENV !== "test") {
        throw new Error("Test environment is required");
    }

    if (!process.env.TEST_MONGO_URI) {
        throw new Error("TEST_MONGO_URI is missing");
    }

    await mongoose.connect(process.env.TEST_MONGO_URI, {
        dbName: "hiretrack_test"
    });

    if (mongoose.connection.name !== "hiretrack_test") {
        await mongoose.disconnect();
        throw new Error("Unsafe database connection");
    }
};

const clearTestDB = async () => {
    if (mongoose.connection.name !== "hiretrack_test") {
        throw new Error("Cannot clear a non-test database");
    }

    const collections = mongoose.connection.collections;

    for (const name in collections) {
        await collections[name].deleteMany({});
    }
};

const disconnectTestDB = async () => {
    await mongoose.disconnect();
};

module.exports = {
    connectTestDB,
    clearTestDB,
    disconnectTestDB
};