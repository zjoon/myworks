console.log("Making a token manager")

function setAuthToken(token) {
    let expiryTime = Date.now() + (24 * 60 * 60 * 1000);
    localStorage.setItem("authToken", token);
    localStorage.setItem("tokenExpiry", expiryTime);




}

setAuthToken("abc123xyz")


let expiryTime = localStorage.getItem("tokenExpiry");
let currentTime = Date.now();

if (currentTime > expiryTime) {
    console.log("Token has expired.");
}
else {
    console.log("Token is still valid. Expires in " + ((expiryTime - currentTime) / (1000 * 60 * 60)).toFixed(2) + " hours.");
}