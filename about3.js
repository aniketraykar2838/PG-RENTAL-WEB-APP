// Scroll reveal for cards
document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".card");
  
    const revealOnScroll = () => {
      const triggerBottom = window.innerHeight * 0.85;
  
      cards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        if (cardTop < triggerBottom) {
          card.classList.add("show");
        } else {
          card.classList.remove("show");
        }
      });
    };
  
    revealOnScroll(); // Initial check
    window.addEventListener("scroll", revealOnScroll);
  });
  
  // Optional test button (if you want to check JS working)
  function sayHello() {
    alert("Welcome to PG Rental!");
  }
  