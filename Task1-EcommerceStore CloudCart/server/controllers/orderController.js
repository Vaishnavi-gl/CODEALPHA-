const Order = require("../models/Order");


const createOrder = async (req, res) => {

    try {

        const newOrder =
            new Order(req.body);

        const savedOrder =
            await newOrder.save();

        res.status(201).json({

            message: "Order Placed Successfully!",

            orderId: savedOrder._id

        });

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};


const getUserOrders = async (req, res) => {

    try {

        const orders =
            await Order.find({
                email: req.params.email
            }).sort({
                createdAt: -1
            });


        res.json(orders);

    }

    catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};


module.exports = {

    createOrder,

    getUserOrders

};