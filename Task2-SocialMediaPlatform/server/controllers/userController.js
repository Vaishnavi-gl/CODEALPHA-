const User = require("../models/User");


// LOGIN USER
async function loginUser(req, res) {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({
            email: email,
            password: password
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

        console.log("❌ LOGIN ERROR:", error);

        res.status(500).json({
            message: "Server error!"
        });

    }
}


// REGISTER USER
async function registerUser(req, res) {

    try {

        const { name, email, password } = req.body;

        const existingUser = await User.findOne({
            email: email
        });

        if (existingUser) {

            return res.status(400).json({
                message: "User already exists"
            });

        }

        const newUser = new User({
            name: name,
            email: email,
            password: password
        });

        await newUser.save();

        res.status(201).json({
            message: "User registered successfully!"
        });

    } catch (error) {

        console.log("❌ REGISTER ERROR:", error);

        res.status(500).json({
            message: "Server error!"
        });

    }

}


module.exports = {
    loginUser,
    registerUser
};