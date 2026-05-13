document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault(); // stop page refresh

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();
    let response = document.getElementById("response");

    if (name === "" || email === "" || message === "") {
        response.style.color = "red";
        response.innerText = "❌ Please fill all fields";
        return;
    }

    response.style.color = "green";
    response.innerText = "✅ Message sent successfully!";

    // Clear form
    document.getElementById("contactForm").reset();
});