const form = document.getElementById("signinform-box");
const email = document.getElementById("email");
const password = document.getElementById("password");
const title = document.getElementById("Flipazon");

    title.addEventListener("click" , (e) => 
    {

    window.location.assign("../index.html");    

    });

form.addEventListener("submit", (e) => {

    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const emailentered = email.value.trim().toLowerCase();
    const passwordentered = password.value;

    if (!emailentered) {
        alert("Please enter your email");
        return;
    }

    const existingUser = users.find((user) => {
        return user.email.trim().toLowerCase() === emailentered;
    });

 if (!existingUser) {

    alert("Account not found. Please sign up.");

} else if (existingUser.Password !== passwordentered) {

    alert("Incorrect password");

} else {

        alert("Welcome " + existingUser.firstname);
        window.location.assign("../index.html");

}

}); 


const passwordinput = document.getElementById("password")
const eyebutton = document.getElementById("eyebutton")
const eyeicon = eyebutton.querySelector("i")

eyebutton.addEventListener("click", function () {
    if (passwordinput.type === "password") {
        passwordinput.type = "text";
        eyeicon.className = "fa-solid fa-eye-slash";
        eyebutton.setAttribute("aria-label", "Hide password");
    } else {
        passwordinput.type = "password";
        eyeicon.className = "fa-solid fa-eye";
        eyebutton.setAttribute("aria-label", "Show password");
    }
});