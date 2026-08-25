// ==============================
// Add Product to Cart
// ==============================

// ==============================
// ADD PRODUCT TO CART
// ==============================

function addToCart(name, price) {

    // Check price
    if (price === undefined || price === null || isNaN(Number(price))) {

        alert("Product price is missing!");

        return;
    }

    let cart =
        JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({

        name: name,

        price: Number(price)

    });

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    alert(
        name + " added to cart!"
    );
}


// ==============================
// Login Function
// ==============================


// ==============================
// Login Function
// ==============================

async function loginUser() {

    const email =
        document.getElementById("loginEmail").value.trim();

    const password =
        document.getElementById("loginPassword").value;


    try {

        const response =
            await fetch("/api/users/login", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    email,
                    password
                })

            });


        const data =
            await response.json();


        // ==============================
        // LOGIN SUCCESS
        // ==============================

        if (response.ok) {

            // Save complete user information
            localStorage.setItem(
                "loggedInUser",
                JSON.stringify(data.user)
            );


            // ⭐ IMPORTANT FOR MY ORDERS
            // Save the email separately
            localStorage.setItem(
                "loggedInEmail",
                email
            );


            // Save login status
            localStorage.setItem(
                "isLoggedIn",
                "true"
            );


            alert("Login Successful!");


            // Redirect to Home
            window.location.href =
                "index.html";

        }


        // ==============================
        // LOGIN FAILED
        // ==============================

        else {

            alert(
                data.message ||
                "Email or password is invalid!"
            );

        }


    }

    catch (error) {

        console.log(
            "LOGIN ERROR:",
            error
        );

        alert("Login Failed!");

    }

}







// ==============================
// Register Function
// ==============================

async function registerUser() {

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;


    // Check empty fields

    if (name === "" || email === "" || password === "" || confirmPassword === "") {

        alert("Please fill all fields!");

        return;
    }


    // Check passwords

    if (password !== confirmPassword) {

        alert("Passwords do not match!");

        return;
    }


    try {

        const response = await fetch("/api/users/register", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                name: name,
                email: email,
                password: password

            })

        });


        const data = await response.json();


        // Registration successful

        if (response.ok) {

            alert("User Registered Successfully!");

            // Redirect to Login page

            window.location.href = "login.html";

        } else {

            alert(data.message);

        }


    } catch (error) {

        console.log(error);

        alert("Registration Failed!");

    }
}


// ==============================
// WISHLIST FUNCTION
// ==============================

function toggleWishlist(product) {

    let wishlist =
        JSON.parse(localStorage.getItem("wishlist")) || [];

    const index = wishlist.findIndex(function (item) {
        return item.id === product.id;
    });

    if (index === -1) {

        // Add product
        wishlist.push(product);

    } else {

        // Remove product
        wishlist.splice(index, 1);

    }

    // Save wishlist
    localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
    );

    // Refresh the page so heart changes
    location.reload();
}

// ==============================
// VIEW PRODUCT
// ==============================

function viewProduct(name) {

    const products = {

        "Samsung Galaxy S25": {
            name: "Samsung Galaxy S25",
            price: 74999,
            category: "Mobiles",
            image: "images/s25.jpg"
        },

        "OnePlus 13": {
            name: "OnePlus 13",
            price: 69999,
            category: "Mobiles",
            image: "images/oneplus13.jpg"
        },

        "Google Pixel 9": {
            name: "Google Pixel 9",
            price: 64999,
            category: "Mobiles",
            image: "images/pixel9.jpg"
        },

        "Xiaomi 14": {
            name: "Xiaomi 14",
            price: 59999,
            category: "Mobiles",
            image: "images/xiaomi14.jpg"
        },

    };


    const product = products[name];


    if (!product) {

        alert("Product details not found!");

        return;
    }


    // Save complete product
    localStorage.setItem(
        "buyNowProduct",
        JSON.stringify(product)
    );


    // Open checkout page
    window.location.href = "checkout.html";
}