document.addEventListener("DOMContentLoaded", () => {
    const registerForm = document.querySelector("#registerForm");
    const loginForm = document.querySelector("#loginForm");
    const caseForm = document.querySelector("#caseForm");
    const logoutButton = document.querySelector("#logoutButton");

    if (registerForm) {
        registerForm.addEventListener("submit", event => {
            event.preventDefault();

            const name = document.querySelector("#name").value.trim();
            const email = document.querySelector("#email").value.trim().toLowerCase();
            const password = document.querySelector("#password").value;
            const status = document.querySelector("#registerStatus");

            if (password.length < 8) {
                status.textContent = "Use at least 8 characters for this demo.";
                return;
            }

            const existing = JSON.parse(localStorage.getItem("demoUser") || "null");
            if (existing && existing.email === email) {
                status.textContent = "A demo account with this email already exists.";
                return;
            }

            localStorage.setItem("demoUser", JSON.stringify({ name, email }));
            status.textContent = "Demo account created. Redirecting to login...";
            setTimeout(() => window.location.href = "login.html", 700);
        });
    }

    if (loginForm) {
        loginForm.addEventListener("submit", event => {
            event.preventDefault();

            const email = document.querySelector("#loginEmail").value.trim().toLowerCase();
            const user = JSON.parse(localStorage.getItem("demoUser") || "null");
            const status = document.querySelector("#loginStatus");

            if (!user || user.email !== email) {
                status.textContent = "Demo account not found. Register first.";
                return;
            }

            sessionStorage.setItem("loggedInUser", JSON.stringify({
                name: user.name,
                email: user.email
            }));

            window.location.href = "dashboard.html";
        });
    }

    if (caseForm) {
        caseForm.addEventListener("submit", event => {
            event.preventDefault();
            const status = document.querySelector("#caseStatus");
            status.textContent = "Demo request submitted locally. Do not use this frontend-only form for real confidential case data.";
            caseForm.reset();
        });
    }

    const userInfo = document.querySelector("#userInfo");
    const dashboardTitle = document.querySelector("#dashboardTitle");

    if (userInfo || dashboardTitle) {
        const user = JSON.parse(sessionStorage.getItem("loggedInUser") || "null");

        if (!user) {
            window.location.href = "login.html";
            return;
        }

        if (dashboardTitle) dashboardTitle.textContent = `Welcome, ${user.name}`;
        if (userInfo) userInfo.textContent = user.email;
    }

    if (logoutButton) {
        logoutButton.addEventListener("click", () => {
            sessionStorage.removeItem("loggedInUser");
            window.location.href = "login.html";
        });
    }
});
