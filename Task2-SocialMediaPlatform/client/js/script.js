async function createPost() {

    const content =
        document.getElementById("postContent").value.trim();

    if (content === "") {
        alert("Please write something!");
        return;
    }

const user = JSON.parse(localStorage.getItem("user"));

if (!user) {

    alert("Please login first!");

    window.location.href = "login.html";

    return;
}

    try {

        const response = await fetch("/api/posts", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
    content: content,
    authorName: user.name
})

        });

        const data = await response.json();

        if (response.ok) {

            alert("Post created successfully! 🎉");

            document.getElementById("postContent").value = "";

            loadPosts();

        } else {

            alert(data.message || "Failed to create post!");

        }

    } catch (error) {

        console.log("POST ERROR:", error);

        alert("Server error!");

    }
}

// ==========================================
// CREATE POST
// ==========================================



// ==========================================
// LOAD POSTS
// ==========================================

async function loadPosts() {

    try {

        const response =
            await fetch("/api/posts");


        const posts =
            await response.json();


        if (!response.ok) {

            alert(
                posts.message ||
                "Failed to load posts!"
            );

            return;
        }


        const postsContainer =
            document.getElementById("postsContainer");


        if (!postsContainer) {

            console.log(
                "postsContainer not found!"
            );

            return;
        }


        // Clear old posts
        postsContainer.innerHTML = "";


        // Display every post
        posts.forEach(function(post) {

            const postCard =
                document.createElement("div");

            postCard.className =
                "post-card";


            postCard.innerHTML = `

               <h3>${post.authorName || "SocialConnect User"}</h3>

                <p>${post.content}</p>

                <small>
                    ${new Date(post.createdAt).toLocaleString()}
                </small>

                <br><br>

       <button onclick="likePost('${post._id}')">
    ❤️ Like ${post.likes || 0}
</button>
                <button onclick="commentPost('${post._id}')">
                    💬 Comment
                </button>
<button onclick="deletePost('${post._id}')">
    🗑️ Delete
</button>

<div class="comments">

    ${
        post.comments && post.comments.length > 0
        ?
        post.comments.map(function(comment) {

            return `<p>💬 ${comment.text}</p>`;

        }).join("")
        :
        ""
    }

</div>
            `;


            postsContainer.appendChild(
                postCard
            );

        });


    }

    catch (error) {

        console.log(
            "LOAD POSTS ERROR:",
            error
        );

        alert("Failed to load posts!");

    }

}



// ==========================================
// LIKE
// ==========================================

async function likePost(id) {

    try {

        const response = await fetch(
            `/api/posts/${id}/like`,
            {
                method: "PUT"
            }
        );

        const data = await response.json();

        if (response.ok) {

            alert(`❤️ Post liked! Total likes: ${data.likes}`);

            loadPosts();

        } else {

            alert(data.message);

        }

    } catch (error) {

        console.log("LIKE ERROR:", error);

        alert("Failed to like post!");

    }
}


// ==========================================
// COMMENT
// ==========================================

async function commentPost(id) {

    const text = prompt("Write your comment:");

    if (!text || text.trim() === "") {
        return;
    }

    try {

        const response = await fetch(
            `/api/posts/${id}/comment`,
            {
                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    text: text.trim()
                })
            }
        );

        const data = await response.json();

        if (response.ok) {

            alert("💬 Comment added successfully!");

            loadPosts();

        } else {

            alert(
                data.message ||
                "Failed to add comment!"
            );

        }

    } catch (error) {

        console.log("COMMENT ERROR:", error);

        alert("Failed to add comment!");

    }
}


// ==========================================
// LOAD POSTS WHEN PAGE OPENS
// ==========================================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        loadPosts();

    }
);


async function registerUser() {

    const name =
        document.getElementById("name").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const password =
        document.getElementById("password").value.trim();


    if (!name || !email || !password) {

        alert("Please fill all fields!");

        return;
    }


    try {

        const response = await fetch(
            "/api/users/register",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    name: name,
                    email: email,
                    password: password
                })
            }
        );


        const data = await response.json();


        if (response.ok) {

            alert("Registration successful! 🎉");

            window.location.href = "login.html";

        } else {

            alert(data.message);

        }


    } catch (error) {

        console.log("REGISTER ERROR:", error);

        alert("Server error!");

    }

}

async function loginUser() {

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    if (email === "" || password === "") {

        alert("Please enter email and password!");

        return;
    }

    try {

        const response = await fetch("/api/users/login", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                email: email,
                password: password
            })

        });

        const data = await response.json();

        if (response.ok) {

            // SAVE LOGGED-IN USER
            localStorage.setItem(
                "user",
                JSON.stringify(data.user)
            );

            alert("Login Successful! 🎉");

            window.location.href = "index.html";

        } else {

            alert(data.message || "Invalid email or password!");

        }

    } catch (error) {

        console.log("LOGIN ERROR:", error);

        alert("Server error!");

    }

}

function logoutUser() {

    localStorage.removeItem("user");

    alert("Logged out successfully!");

    window.location.href = "index.html";

}

function updateNavbar() {

    const user =
        JSON.parse(localStorage.getItem("user"));

    const loginLink =
        document.getElementById("loginLink");

    const registerLink =
        document.getElementById("registerLink");

    const welcomeUser =
        document.getElementById("welcomeUser");

    const logoutLink =
        document.getElementById("logoutLink");


    if (user) {

        loginLink.style.display = "none";

        registerLink.style.display = "none";

        welcomeUser.style.display = "inline";

        welcomeUser.textContent =
            "Welcome, " + user.name;

        logoutLink.style.display = "inline";

    } else {

        loginLink.style.display = "inline";

        registerLink.style.display = "inline";

        welcomeUser.style.display = "none";

        logoutLink.style.display = "none";

    }

}

document.addEventListener(
    "DOMContentLoaded",
    function() {

        updateNavbar();

    }
);

async function deletePost(id) {

    const confirmDelete =
        confirm("Are you sure you want to delete this post?");

    if (!confirmDelete) {
        return;
    }

    console.log("DELETE ID:", id);

    try {

        const response = await fetch(
            `/api/posts/${id}`,
            {
                method: "DELETE"
            }
        );

        console.log("DELETE STATUS:", response.status);

        const data = await response.json();

        console.log("DELETE RESPONSE:", data);

        if (response.ok) {

            alert("🗑️ Post deleted successfully!");

            loadPosts();

        } else {

            alert(
                data.message ||
                "Delete failed!"
            );

        }

    } catch (error) {

        console.log("❌ DELETE ERROR:", error);

        alert("Delete request failed! Check VS Code/Browser Console.");

    }

}