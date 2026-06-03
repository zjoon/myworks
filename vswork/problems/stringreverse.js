

let user = prompt("Enter a string to reverse:");

function reverseString(str) {
    let reversed = "";
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
}

let reversedString = reverseString(user);

console.log("Mirror:", user + reversedString);
