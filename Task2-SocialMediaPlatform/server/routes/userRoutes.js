const express = require("express");

const router = express.Router();

const User = require("../models/User");
const {
    loginUser,
    registerUser
} = require("../controllers/userController");


// REGISTER
router.post("/register", registerUser);


// LOGIN
router.post("/login", loginUser);


module.exports = router;

// REGISTER
router.post("/register", async (req, res) => {

    try {

        const {
            name,
            email,
            password
        } = req.body;


        if (!name || !email || !password) {

            return res.status(400).json({
                message: "Please fill all fields"
            });

        }


        const existingUser =
            await User.findOne({ email });

        if (existingUser) {

            return res.status(400).json({
                message: "Email already registered"
            });

        }


        const user = new User({
            name,
            email,
            password
        });


        await user.save();


        res.status(201).json({
            message: "Registration successful!"
        });


    } catch (error) {

        console.log("REGISTER ERROR:", error);

        res.status(500).json({
            message: "Server error!"
        });

    }

});


// LOGIN
router.post("/login", async (req, res) => {

    try {

        const {
            email,
            password
        } = req.body;


        const user =
            await User.findOne({
                email,
                password
            });


        if (!user) {

            return res.status(401).json({
                message: "Invalid email or password"
            });

        }


        res.json({
            message: "Login successful!",
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });


    } catch (error) {

        console.log("LOGIN ERROR:", error);

        res.status(500).json({
            message: "Server error!"
        });

    }

});


module.exports = router;