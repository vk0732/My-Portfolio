// Dark Mode

function darkMode() {
    document.body.classList.toggle("dark");

    let btn = document.getElementById("theme-btn");

    if (document.body.classList.contains("dark")) {
        btn.innerHTML = "☀️ Light Mode";
    } else {
        btn.innerHTML = "🌙 Dark Mode";
    }
}

// Welcome Message

window.onload = function () {
    alert("Welcome to Vivek Yadav's Portfolio 🚀");
}

// Contact Form

function sendMessage() {

    let name = document.getElementById("name").value;

    if (name == "") {
        alert("Please Enter Your Name");
    } else {
        alert("Thank You " + name + " 😊");
    }