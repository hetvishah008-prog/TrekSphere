
document.addEventListener("DOMContentLoaded", function () {

    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");

    const showSignup = document.getElementById("showSignup");
    const showLogin = document.getElementById("showLogin");

    const formTitle = document.getElementById("formTitle");
    const formSubtitle = document.getElementById("formSubtitle");

    const message = document.getElementById("message");

    // Switch to Signup
    showSignup.addEventListener("click", function () {
        loginForm.classList.add("hidden");
        signupForm.classList.remove("hidden");

        formTitle.textContent = "Join TrekSphere!";
        formSubtitle.textContent = "Create an account and start exploring.";

        clearMessage();
    });

    // Switch to Login
    showLogin.addEventListener("click", function () {
        signupForm.classList.add("hidden");
        loginForm.classList.remove("hidden");

        formTitle.textContent = "Welcome Back!";
        formSubtitle.textContent = "Sign in to continue your journey.";

        clearMessage();
    });

    // Show / Hide Password
    document.querySelectorAll(".toggle-password").forEach(function (button) {

        button.addEventListener("click", function () {

            const input = document.getElementById(
                button.dataset.target
            );

            if (input.type === "password") {
                input.type = "text";
                button.textContent = "Hide";
            } else {
                input.type = "password";
                button.textContent = "Show";
            }

        });

    });

    // Display messages
    function showMessage(text, type) {
        message.textContent = text;
        message.className = "message " + type;
    }

    function clearMessage() {
        message.textContent = "";
        message.className = "message";
    }

    // Get saved accounts
    function getUsers() {
        return JSON.parse(localStorage.getItem("treksphereUsers")) || [];
    }

    // Signup
    signupForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("signupName").value.trim();
        const email = document.getElementById("signupEmail").value.trim().toLowerCase();
        const phone = document.getElementById("signupPhone").value.trim();

        const password = document.getElementById("signupPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if (!name || !email || !phone || !password || !confirmPassword) {
            showMessage("Please fill in all fields.", "error");
            return;
        }

        if (!/^\d{10}$/.test(phone)) {
            showMessage("Enter a valid 10-digit phone number.", "error");
            return;
        }

        if (password.length < 6) {
            showMessage("Password must contain at least 6 characters.", "error");
            return;
        }

        if (password !== confirmPassword) {
            showMessage("Passwords do not match!", "error");
            return;
        }

        const users = getUsers();

        const existingUser = users.find(function (user) {
            return user.email === email;
        });

        if (existingUser) {
            showMessage("This email is already registered.", "error");
            return;
        }

        users.push({
            name: name,
            email: email,
            phone: phone,
            password: password
        });

        localStorage.setItem("treksphereUsers", JSON.stringify(users));

        showMessage("Account created successfully! You can now log in.", "success");

        signupForm.reset();

        setTimeout(function () {

            signupForm.classList.add("hidden");
            loginForm.classList.remove("hidden");

            formTitle.textContent = "Welcome Back!";
            formSubtitle.textContent = "Sign in to continue your journey.";

            document.getElementById("loginEmail").value = email;

        }, 1200);

    });

    // Login
    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const password = document.getElementById("loginPassword").value;

        const users = getUsers();

        const user = users.find(function (account) {
            return account.email === email &&
                   account.password === password;
        });

        if (!user) {
            showMessage("Incorrect email or password.", "error");
            return;
        }

        // Save demo login session
        localStorage.setItem("treksphereCurrentUser", JSON.stringify({
            name: user.name,
            email: user.email
        }));

        showMessage("Login successful! Welcome, " + user.name + ".", "success");

        // Open the main TrekSphere homepage
window.dispatchEvent(new Event("treksphere:login"));

    });

});
