function addShow() {
  const input = document.getElementById("tvName");
  const message = document.getElementById("message");

  const showName = input.value.trim();

  if (showName === "") {
    message.textContent = "Please enter a TV show name";
    message.style.color = "red";
    return;
  }

  const firstChar = showName.charAt(0);

  if (!/^[a-zA-Z]/.test(firstChar)) {
    message.textContent = "Invalid TV Show name";
    message.style.color = "red";
    return;
  }

  message.innerHTML = "<span style='color:green'>" + showName + "</span> has been added";

  input.value = "";
}