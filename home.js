function searchPG() {
  const input = document.getElementById("searchInput").value.toLowerCase();
  const listings = document.querySelectorAll(".card");

  listings.forEach(card => {
    const text = card.textContent.toLowerCase();
    card.style.display = text.includes(input) ? "block" : "none";
  });
}

function openForm() {
  document.getElementById("registrationForm").style.display = "block";
}

function closeForm() {
  document.getElementById("registrationForm").style.display = "none";
}

function submitForm(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const city = document.getElementById("city").value.trim();
  const room = document.getElementById("room").value;

  const bookingData = {
    name,
    email,
    phone,
    city,
    room,
    bookedAt: new Date().toISOString()
  };

  // Save to localStorage
  const bookings = JSON.parse(localStorage.getItem("pgBookings")) || [];
  bookings.push(bookingData);
  localStorage.setItem("pgBookings", JSON.stringify(bookings));

  alert("Booking data saved successfully!");
  document.querySelector(".form-container").reset();
  closeForm();
}



function filterAmenities() {
  const input = document.getElementById("amenitySearch").value.toLowerCase();
  const amenities = document.querySelectorAll(".amenity-card");

  amenities.forEach(card => {
    const text = card.textContent.toLowerCase();
    card.style.display = text.includes(input) ? "block" : "none";
  });
}

function searchPG() {
  const selectedValue = document.getElementById("searchSelect").value.toLowerCase();
  const listings = document.querySelectorAll(".card");

  listings.forEach(card => {
    const text = card.textContent.toLowerCase();
    // Show all if "All" is selected (value is empty)
    card.style.display = selectedValue === "" || text.includes(selectedValue) ? "block" : "none";
  });
}
