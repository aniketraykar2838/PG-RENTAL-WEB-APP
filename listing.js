  document.addEventListener("DOMContentLoaded", function () {
     const buttons = document.querySelectorAll(".listing-card button");
  
     buttons.forEach((button) => {
       button.addEventListener("click", function () {
         const pgName = this.parentElement.querySelector("h3").innerText;
         alert(`Thank you for your interest in ${pgName}!\nWe'll contact you soon.`);
       });
     });
   });

   function showToast(message) {
     const toast = document.getElementById("toast");
   toast.innerText = message;
    toast.classList.add("show");
  
     setTimeout(() => {
      toast.classList.remove("show");
    }, 3000);
   }
  
   buttons.forEach((button) => {
     button.addEventListener("click", function () {
       const pgName = this.parentElement.querySelector("h3").innerText;
      showToast(`Booking request sent for ${pgName}`);
    });
   });

   document.addEventListener("DOMContentLoaded", function () {
    const bookButtons = document.querySelectorAll(".book-now");
  
    bookButtons.forEach(button => {
      button.addEventListener("click", () => {
        const pgName = encodeURIComponent(button.getAttribute("data-pgname"));
        const city = encodeURIComponent(button.getAttribute("data-city"));
  
        // Redirect to booking page with PG info in URL
        window.location.href = `Book.html?pgName=${pgName}&city=${city}`;
      });
    });
  });
  
  