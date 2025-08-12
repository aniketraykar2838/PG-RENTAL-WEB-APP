
  function filterAmenities() {
    const input = document.getElementById("amenitySearch").value.toLowerCase();
    const amenities = document.querySelectorAll(".amenity-card");

    amenities.forEach(card => {
      const text = card.textContent.toLowerCase();
      card.style.display = text.includes(input) ? "block" : "none";
    });
  }
