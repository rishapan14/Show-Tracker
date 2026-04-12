const users = [
  { email: "rishap@gmail.com", password: "1234" },
  { email: "rishapan@gmail.com", password: "abcd" },
  { email: "shanujan@gmail.com", password: "pass123" },
  { email: "babushan@gmail.com", password: "babu" },
  { email: "jeyenthiran@gmail.com", password: "jey1" }
];

function loginUser(event) {
  event.preventDefault(); 

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  let isValid = false;

  for (let i = 0; i < users.length; i++) {
    if (users[i].email === email && users[i].password === password) {
      isValid = true;
      break;
    }
  }

  
  if (isValid) {
    alert("Login Successful");

  } else {
    alert("Login Unsuccessful");
  }
}