document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("enquiryForm");
  const status = document.getElementById("formStatus");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get form values
    const name = document.getElementById("name").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const city = document.getElementById("city").value.trim();
    const enquiryType = document.getElementById("enquiryType").value;
    const message = document.getElementById("message").value.trim();

    // Create an enquiry object
    const enquiryData = {
      name,
      mobile,
      city,
      enquiryType,
      message,
      timestamp: new Date().toISOString()
    };

    // Get existing enquiries or create new array
    let enquiries = JSON.parse(localStorage.getItem("enquiries")) || [];

    // Add new enquiry to array
    enquiries.push(enquiryData);

    // Save back to localStorage
    localStorage.setItem("enquiries", JSON.stringify(enquiries));

    // Feedback to user
    status.textContent = "Your enquiry has been saved successfully!";
    status.style.color = "green";

    // Optional: Clear form
    form.reset();
  });
});
