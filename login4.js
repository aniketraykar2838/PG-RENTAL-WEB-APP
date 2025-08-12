 
document.getElementById("loginForm").addEventListener("submit", function(event) {
  event.preventDefault();

  alert("Login successful! Redirecting to home page...");
  window.location.href = "index.html"; // Make sure this file exists
});
