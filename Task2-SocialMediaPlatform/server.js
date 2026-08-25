const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");

require("dotenv").config();

const postRoutes = require("./server/routes/postRoutes");
const userRoutes = require("./server/routes/userRoutes");
const app = express();


// Middleware
app.use(cors());

app.use(express.json());


// Frontend
app.use(express.static(path.join(__dirname, "client")));


// Post API
app.use("/api/posts", postRoutes);
app.use("/api/users", userRoutes);

// Home test
app.get("/", function(req, res) {

    res.send("🚀 Social Media Platform is running!");

});


// MongoDB
mongoose.connect(process.env.MONGO_URI)

    .then(function() {

        console.log("✅ MongoDB Connected Successfully");

    })

    .catch(function(error) {

        console.log("❌ MongoDB Connection Error:", error);

    });


// Server
const PORT = 3000;

app.listen(PORT, function() {

    console.log(
        `🚀 Server running at http://localhost:${PORT}`
    );

});