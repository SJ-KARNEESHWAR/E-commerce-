function validateLogin() {
  let email = document.getElementById("loginEmail").value;
  let pass = document.getElementById("loginPass").value;

  if (email === "" || pass === "") {
    alert("Email and Password are required!");
    return false;
  }
  alert("Login Successful!");
  return true;
}

function validateRegister() {
  let name = document.getElementById("regName").value;
  let email = document.getElementById("regEmail").value;
  let pass = document.getElementById("regPass").value;
  let confirm = document.getElementById("regConfirm").value;

  if (name === "" || email === "" || pass === "" || confirm === "") {
    alert("All fields are required!");
    return false;
  }
  if (pass !== confirm) {
    alert("Passwords do not match!");
    return false;
  }
  alert("Registration Successful!");
  return true;
}
