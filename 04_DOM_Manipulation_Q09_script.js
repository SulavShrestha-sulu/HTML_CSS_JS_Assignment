const form = document.getElementById("registrationForm");
const message = document.getElementById("message");

form.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !password) {
    message.textContent = "All fields are required.";
  } else if (name.length < 3) {
    message.textContent = "Name must contain at least 3 characters.";
  } else if (!emailPattern.test(email)) {
    message.textContent = "Please enter a valid email address.";
  } else if (password.length < 6) {
    message.textContent = "Password must contain at least 6 characters.";
  } else {
    message.textContent = "Registration Successful!";
    form.reset();
  }
});
