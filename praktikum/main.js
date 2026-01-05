function login() {
  var usernameInput = document.getElementById("username").value;
  var passwordInput = document.getElementById("password").value;

  checkuserdata(usernameInput, passwordInput);
}

function checkuserdata(username, password) {
  var correctUsername = "kresno";
  var correctPassword = "123";

  if (username === correctUsername && password === correctPassword) {
    alert("Benar");
  } else {
    alert("Salah");
  }
}
