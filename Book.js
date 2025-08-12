// // function handleBooking(event) {
// //   event.preventDefault();

// //   const name = document.getElementById("fullName").value;
// //   const email = document.getElementById("email").value;
// //   const phone = document.getElementById("phone").value;
// //   const city = document.getElementById("citytype").value;
// //   const roomType = document.getElementById("roomType").value;

  
// //   alert("Booking Successful!");


// //   document.getElementById("confirmationMessage").innerText =
// //     `Thank you, ${name}! Your booking for a ${roomType} room in ${city} has been submitted.`;


// //   document.getElementById("bookingForm").reset();
// // }


// // // const cities = [
// // //   "New York", "London", "Tokyo", "Paris", "Dubai", "Singapore",
// // //   "Sydney", "Berlin", "Toronto", "Mumbai", "Delhi", "Bangalore",
// // //   "Los Angeles", "Chicago", "Barcelona", "Rome", "Istanbul", "Seoul"
// // // ];


// // function populateCityDropdown() {
// //   const cityDropdown = document.getElementById("citytype");

// //   cities.forEach(city => {
// //     const option = document.createElement("option");
// //     option.value = city;
// //     option.textContent = city;
// //     cityDropdown.appendChild(option);
// //   });
// // }


// // function handleBooking(event) {
// //   event.preventDefault();

// //   const name = document.getElementById("fullName").value;
// //   const email = document.getElementById("email").value;
// //   const phone = document.getElementById("phone").value;
// //   const city = document.getElementById("citytype").value;
// //   const roomType = document.getElementById("roomType").value;

// //   const message = `Thank you, ${name}! Your booking for a ${roomType} room in ${city} has been received.`;
// //   document.getElementById("confirmationMessage").textContent = message;
// // }


// // window.addEventListener("DOMContentLoaded", populateCityDropdown);


// // Book.js

// function handleBooking(event) {
//   event.preventDefault(); // Prevent form from submitting normally

//   // Collect form values
//   const fullName = document.getElementById("fullName").value.trim();
//   const email = document.getElementById("email").value.trim();
//   const phone = document.getElementById("phone").value.trim();
//   const city = document.getElementById("City").value.trim(); // case-sensitive ID
//   const roomType = document.getElementById("roomType").value;

//   // Basic validation
//   if (!fullName || !email || !phone || !city || !roomType) {
//     alert("Please fill in all fields.");
//     return;
//   }

//   // Save booking info to localStorage (optional)
//   const bookingData = {
//     fullName,
//     email,
//     phone,
//     city,
//     roomType,
//     bookingDate: new Date().toLocaleString(),
//   };

//   // You can use a unique key if storing multiple bookings
//   localStorage.setItem("userBooking", JSON.stringify(bookingData));

//   // Show confirmation message
//   const messageDiv = document.getElementById("confirmationMessage");
//   messageDiv.innerHTML = `
//     <p>Thank you, <strong>${fullName}</strong>! Your booking for a <strong>${roomType}</strong> room in <strong>${city}</strong> has been received.</p>
//   `;
//   messageDiv.style.color = "green";

//   // Optionally, reset the form
//   document.getElementById("bookingForm").reset();
// }

function handleBooking(event) {
  event.preventDefault(); // Prevent page refresh

  // Collect form data
  const fullName = document.getElementById("fullName").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const city = document.getElementById("City").value;
  const roomType = document.getElementById("roomType").value;

  // Create an object with the data
  const bookingData = {
    fullName,
    email,
    phone,
    city,
    roomType,
  };

  // Save data to localStorage
  localStorage.setItem("bookingInfo", JSON.stringify(bookingData));

  // Optional: Show a success message or redirect to payment page
  alert("Booking details saved successfully!");
  window.location.href = "payment.html"; // Redirect to payment
}

// Select all Book Now buttons
const bookButtons = document.querySelectorAll(".listing-card button");

bookButtons.forEach(button => {
  button.addEventListener("click", () => {
    // Find the PG card container
    const card = button.closest(".listing-card");

    // Extract the PG data
    const pgName = card.querySelector("h3").innerText;
    const location = card.querySelector("p").innerText.replace("Location: ", "");
    const rent = card.querySelectorAll("p")[1].innerText.replace("Rent: ", "");

    // Save PG info to localStorage
    localStorage.setItem("selectedPG", JSON.stringify({
      pgName,
      location,
      rent
    }));

    // Redirect to booking page
    window.location.href = "book.html";
  });
});


const pgData = JSON.parse(localStorage.getItem("selectedPG"));

if (pgData) {
  document.getElementById("pg-details").innerHTML = `
    <p><strong>PG Name:</strong> ${pgData.pgName}</p>
    <p><strong>Location:</strong> ${pgData.location}</p>
    <p><strong>Rent:</strong> ${pgData.rent}</p>
  `;
} else {
  document.getElementById("pg-details").innerText = "No PG selected.";
}



