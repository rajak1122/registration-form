//Selecting Elements...//

var nameInput = document.getElementById("inputbox__name");
var emailInput = document.getElementById("inputbox__email");
var passwordInput = document.getElementById("inputbox__password");
var btn = document.getElementById("submit__button");

function EmptyName() {
  if (nameInput.value.trim() === "") {
    alert("Enter your name!.");
  } else if (emailInput.value.trim() === "") {
    alert("Enter your email");
  } else if (!emailInput.value.endsWith("@gmail.com")) {
    alert("Enter a valid Gmail address");
  } else if (passwordInput.value.trim() === "") {
    alert("Enter your password");
  } else if (passwordInput.value.length < 6) {
    alert("Password must be atleast 6 characters");
  } else {
    alert("Registration Successful 🎉");
  }
}
