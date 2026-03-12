function validateform(event) {
    event.preventDefault();
    clearErrors();

    let valid = true;

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const password = document.getElementById("password").value.trim();
    const confirmpassword = document.getElementById("confirmpassword").value.trim();

    const gender = document.querySelector('input[name="gender"]:checked');
    const skills = document.querySelectorAll('input[name="skills"]:checked');
    const citydropdown = document.getElementById("citydropdown").value;

    // Name Validation
    if (name === "") {
        showError("nameerror", "Name is required");
        valid = false;
    } else if (name.length < 2) {
        showError("nameerror", "Name length must be at least 2 characters");
        valid = false;
    }

    // Email Validation
    if (email === "") {
        showError("emailerror", "Email is required");
        valid = false;
    } else if (!validateEmail(email)) {
        showError("emailerror", "Enter valid email");
        valid = false;
    }

    // Phone Validation
    if (phone === ""){
        showError("phoneerror", "Phone number is required");
        valid = false;
    } else if (!validatePhone(phone)) {
        showError("phoneerror", "Enter valid 10 digit phone number");
        valid = false;
    }

    // Password Validation
    if (password === "") {
        showError("passworderror", "Password is required");
        valid = false;
    }else if (!validatePassword(password)) {    
        showError("passworderror", "Password must be at least 8 characters long and include uppercase, lowercase, number, and special character");
        valid = false;
    }

    // Confirm Password
    if (confirmpassword === "") {
        showError("confirmpassworderror", "Confirm password is required");
        valid = false;
    } else if (password !== confirmpassword) {
        showError("confirmpassworderror", "Passwords do not match");
        valid = false;
    }

    // Gender Validation
    if (!gender) {
        showError("gendererror", "Please select gender");
        valid = false;
    }

    // Skills Validation
    if (skills.length === 0) {
        showError("skillserror", "Please select at least one skill");
        valid = false;
    }

    // City Validation
    if (citydropdown === "") {
        showError("citydropdownerror", "Please select city");
        valid = false;
    }

    if (valid) {
        alert("Form is valid and registered successfully");
        document.getElementById("myform").reset();
    }
}

// Email validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Phone validation
function validatePhone(phone) {
    const re = /^\d{10}$/;
    return re.test(phone);
}
function validatePassword(password) {
    const re = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return re.test(password);
}

// Show error message
function showError(elementId, message) {
    document.getElementById(elementId).innerText = message;
}

// Clear previous errors
function clearErrors() {
    const errorIds = [
        "nameerror",
        "emailerror",
        "phoneerror",
        "passworderror",
        "confirmpassworderror",
        "gendererror",
        "skillserror",
        "citydropdownerror"
    ];

    errorIds.forEach(function(id) {
        document.getElementById(id).innerText = "";
    });
}

// Add event listener
function addEventListeners() {
    document.getElementById("myform").addEventListener("submit", validateform);
}

window.onload = addEventListeners;