const card = document.getElementById("loginCard");


card.addEventListener("mousemove", (e) => {
  const rect = card.getBoundingClientRect();
  const x = e.clientX - rect.left; // mouse X inside card
  const y = e.clientY - rect.top; // mouse Y inside card

  const centerX = rect.width / 2;
  const centerY = rect.height / 2;

  const rotateX = ((y - centerY) / centerY) * 8; // max tilt 8deg
  const rotateY = ((x - centerX) / centerX) * -8;

  card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
});

card.addEventListener("mouseleave", () => {
  card.style.transform = "rotateX(0) rotateY(0) scale(1)";
});

document.getElementById("login-btn").addEventListener("click", (e) => {
  e.preventDefault();
  const email = document.getElementById("email");
  const password = document.getElementById("password");

  if (password === "") {
    alert("Password cannot be empty");
    return;
  }

  // Check if email is empty
  if (email === "") {
    alert("Email cannot be empty");
    return;
  }
  alert("Login successful");
  // window.location.href = "index.html";
  window.location.replace("index.html");
});
