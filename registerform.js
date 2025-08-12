 
document.getElementById("registerForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("gmail").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  // Simple password match check
  if (password !== confirmPassword) {
    alert("Passwords do not match.");
    return;
  }

  // Save to localStorage
  const user = {
    name: name,
    email: email,
    password: password
  };

  localStorage.setItem("user", JSON.stringify(user));

  alert("Registration successful! Redirecting to login page...");
  window.location.href = "login4.html"; // redirect to login page
});
