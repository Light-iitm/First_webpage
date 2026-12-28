
function welUser(username, username2) {
    alert("Welcome user: " + username + " " + username2);
}



var form = document.getElementById("signupform");

const SUBMIT = document.getElementById("submit");

const warningmsg = document.getElementById("warningmsg");

const mobileInput = document.getElementById("mobile");  









function validatepassword(password, cpassword, errors) {

    if (password.length < 12) {
        errors.push("• At least 12 characters long");
    }

    if (!/[A-Z]/.test(password)) {
        errors.push("• Contains at least one uppercase letter");
    }

    if (!/[a-z]/.test(password)) {
        errors.push("• Contains at least one lowercase letter");
    }

    if (!/[0-9]/.test(password)) {
        errors.push("• Contains at least one number");
    }

    if (!/[^a-zA-Z0-9\s]/.test(password)) {
        errors.push("• Contains at least one special character");
    }

    if (password !== cpassword) {
        errors.push("• Passwords do not match");
    }

}



function validatemobilenumber(mobilenoinput, errors) {

    const number = mobilenoinput.replace(/^\+91\s*/, "").trim();

    if (!/^[6-9][0-9]{9}$/.test(number)) {
        errors.push("• Invalid Mobile Number");
    }

}

function storevalues() {

    const user = {
        id: crypto.randomUUID(),
        firstname: document.getElementById("fname").value,
        lastname: document.getElementById("lname").value,
        email: document.getElementById("email").value,
        mobile: document.getElementById("mobile").value
    };

    var saved = localStorage.getItem("users");

    var data = saved ? JSON.parse(saved) : [];

    data.push(user);

    localStorage.setItem("users", JSON.stringify(data));

}


const prefix = "+91 ";

mobileInput.value = prefix;


mobileInput.addEventListener("input", () => {

    if (!mobileInput.value.startsWith(prefix)) {

        mobileInput.value = prefix +
            mobileInput.value.replace(/^\+91\s*/, "");

    }

});


mobileInput.addEventListener("keydown", (e) => {

    if (
        (e.key === "Backspace" || e.key === "ArrowLeft") &&
        mobileInput.selectionStart <= prefix.length &&
        mobileInput.selectionEnd <= prefix.length
    ) {

        e.preventDefault();

    }

});




form.addEventListener("submit", (e) => {

    e.preventDefault();

    const password = document.getElementById("pwd").value;

    const cpassword = document.getElementById("cpwd").value;

    const mobilenoinput = mobileInput.value;

    let errors = [];



    validatepassword(password, cpassword, errors);

    validatemobilenumber(mobilenoinput, errors);



    if (errors.length === 0) {

        warningmsg.textContent = "";

        SUBMIT.style.margin = "30px auto 0";

        welUser(
    document.getElementById("fname").value,
    document.getElementById("lname").value
);

        form.reset();

        mobileInput.value = prefix;

console.log(JSON.parse(localStorage.getItem("firstnames")));
    }

    else {

        SUBMIT.style.removeProperty("margin");

        SUBMIT.style.marginTop = "0px";

        warningmsg.textContent = errors.join("\n");

    }

});

