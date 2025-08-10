// Mouse reactive hover effect
const signupCard = document.getElementById("signup-card");

document.addEventListener("mousemove", (e) => {
  const x = (window.innerWidth / 2 - e.pageX) / 25;
  const y = (window.innerHeight / 2 - e.pageY) / 25;
  signupCard.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
});

// Reset on mouse leave
document.addEventListener("mouseleave", () => {
  signupCard.style.transform = `rotateY(0deg) rotateX(0deg)`;
});


document.getElementById("signup-btn").addEventListener("click", (e) => {
  e.preventDefault();
  const fullname = document.getElementById("fullname").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirm-password").value;

  if (password !== confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  if (password.length < 8) {
    alert("Password must be at least 8 characters long");
    return;
  }

  // Check if email is valid
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert("Invalid email format");
    return;
  }

  // Check if fullname is empty
  if (fullname.trim() === "") {
    alert("Full name cannot be empty");
    return;
  }

  // Check if password is empty
  if (password.trim() === "") {
    alert("Password cannot be empty");
    return;
  }

  // Check if email is empty
  if (email.trim() === "") {
    alert("Email cannot be empty");
    return;
  }

  alert("Signup successful");
  window.location.replace("index.html");
});             
    