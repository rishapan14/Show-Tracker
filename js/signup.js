let users = [];

function signupUser(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const message = document.getElementById("message");

  if (!/^[A-Za-z]{6,}$/.test(name)) {
    message.textContent = "Name must be at least 6 letters (no numbers or symbols)";
    message.style.color = "red";
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    message.textContent = "Invalid Email";
    message.style.color = "red";
    return;
  }

  if (!/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@#$%^&*!]).{8}$/.test(password)) {
    message.textContent = "Password must be 8 chars (A-Z, a-z, number, symbol)";
    message.style.color = "red";
    return;
  }

  const user = {
    name: name,
    email: email,
    password: password
  };

  users.push(user);

  console.log(users); 

  message.textContent = "Signup Successful ✅";
  message.style.color = "green";

  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("password").value = "";
}