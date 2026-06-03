function isValid(password) {
    if (password.length < 8) {
        return false;
    }
    let hasUpper = false;
    let hasLower = false;
    let hasDigit = false;

    for (let i = 0; i < password.length; i++) {
        let char = password[i];

        if (char >= 'A' && char <= 'Z') {
            hasUpper = true;
        }
        else if (char >= 'a' && char <= 'z') {
            hasLower = true;
        }
        else if (char >= '0' && char <= '9') {
            hasDigit = true;
        }
    }

    return hasUpper && hasLower && hasDigit;
}

// User input with validation
let user = prompt("Enter a password:");

// 🔥 Check if user cancelled or entered nothing
if (user === null) {
    alert("You cancelled the prompt.");
}
else if (user.trim() === "") {
    alert("You entered an empty password. Please enter a valid password.");
}
else if (isValid(user)) {
    alert("✅ Password is valid.");
}
else {
    alert("❌ Password is invalid. It must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, and one digit.");
}