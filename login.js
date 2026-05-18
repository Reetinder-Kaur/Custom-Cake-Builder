
const users = [
  { username: "guest", password: "1234" },
  { username: "admin", password: "admin123" },
  { username: "priya", password: "cake123" },
  { username: "arjun", password: "sweet456" },
  { username: "ritu", password: "bake789" },
  { username: "user1", password: "pass1" },
  { username: "user2", password: "pass2" },
  { username: "user3", password: "pass3" },
  { username: "demo", password: "demo123" },
  { username: "test", password: "test123" }
];

const form = document.getElementById("loginForm");
const message = document.getElementById("message");
const forgot = document.getElementById("forgotPass");

form.addEventListener("submit", (e)=> {
 e.preventDefault();

  const usernameInput = document.getElementById("username").value;
  const passwordInput = document.getElementById("password").value;

  let isValid = false;

  for (let i = 0; i < users.length; i++) {
    if (users[i].username == usernameInput && users[i].password == passwordInput) {
      isValid = true;
      break;
    }
  }

  if (isValid) {
    message.style.color = "green";
    message.textContent = "Login successful!";

    setTimeout(() => {
      window.location.href = "index.html";
    }, 1000);

  } else {
    message.style.color = "red";
    message.textContent = "*Invalid username or password";
  }
});


forgot.addEventListener("click", ()=> {
  let creds = `--Guest Credentials--\nusername: guest\npassword: 1234`;
  alert(creds);
});