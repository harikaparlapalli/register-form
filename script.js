document
.getElementById("registrationForm")
.addEventListener("submit", async (event) => {

    event.preventDefault();

    const userData = {

        first_name: document.getElementById("first_name").value,
        last_name: document.getElementById("last_name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        gender: document.getElementById("gender").value,
        dob: document.getElementById("dob").value,
        address: document.getElementById("address").value,
        college: document.getElementById("college").value,
        branch: document.getElementById("branch").value,
        roll_number: document.getElementById("roll_number").value,
        event_name: document.getElementById("event_name").value
    };

    const response = await fetch("/register", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(userData)
    });

    const result = await response.json();

    document.getElementById("message").innerText =
        result.message;
});