// This file contains JavaScript functions for form validation, localStorage management, and dynamic updates to the cart and profile pages.

document.addEventListener("DOMContentLoaded", function() {
    // Function to validate login form
    const validateLoginForm = () => {
        const username = document.getElementById("login-username").value;
        const password = document.getElementById("login-password").value;
        const storedUser = JSON.parse(localStorage.getItem("user"));

        if (username === storedUser.username && password === storedUser.password) {
            alert("Login successful!");
            // Redirect to profile page
            window.location.href = "profile.html";
        } else {
            alert("Invalid username or password.");
        }
    };

    // Function to validate registration form
    const validateRegisterForm = () => {
        const username = document.getElementById("register-username").value;
        const email = document.getElementById("register-email").value;
        const password = document.getElementById("register-password").value;

        if (username && email && password) {
            const user = { username, email, password };
            localStorage.setItem("user", JSON.stringify(user));
            alert("Registration successful! You can now log in.");
            // Redirect to login page
            window.location.href = "login.html";
        } else {
            alert("Please fill in all fields.");
        }
    };

    // Function to update profile
    const updateProfile = () => {
        const storedUser = JSON.parse(localStorage.getItem("user"));
        document.getElementById("profile-username").value = storedUser.username;
        document.getElementById("profile-email").value = storedUser.email;

        document.getElementById("update-profile").addEventListener("click", () => {
            const newUsername = document.getElementById("profile-username").value;
            const newEmail = document.getElementById("profile-email").value;

            if (newUsername && newEmail) {
                storedUser.username = newUsername;
                storedUser.email = newEmail;
                localStorage.setItem("user", JSON.stringify(storedUser));
                alert("Profile updated successfully!");
            } else {
                alert("Please fill in all fields.");
            }
        });
    };

    // Function to manage cart
    const manageCart = () => {
        const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
        const cartContainer = document.getElementById("cart-items");

        cartItems.forEach(item => {
            const itemElement = document.createElement("div");
            itemElement.innerHTML = `
                <p>${item.name} - Quantity: ${item.quantity}</p>
                <button onclick="removeFromCart('${item.id}')">Remove</button>
            `;
            cartContainer.appendChild(itemElement);
        });
    };

    // Function to remove item from cart
    window.removeFromCart = (id) => {
        let cartItems = JSON.parse(localStorage.getItem("cart")) || [];
        cartItems = cartItems.filter(item => item.id !== id);
        localStorage.setItem("cart", JSON.stringify(cartItems));
        manageCart(); // Refresh cart display
    };

    // Event listeners for forms
    if (document.getElementById("login-form")) {
        document.getElementById("login-form").addEventListener("submit", (e) => {
            e.preventDefault();
            validateLoginForm();
        });
    }

    if (document.getElementById("register-form")) {
        document.getElementById("register-form").addEventListener("submit", (e) => {
            e.preventDefault();
            validateRegisterForm();
        });
    }

    if (document.getElementById("profile-page")) {
        updateProfile();
    }

    if (document.getElementById("cart-page")) {
        manageCart();
    }
});