 

function toggleCardDetails(showCard) {
  document.getElementById("cardDetails").style.display = showCard ? "block" : "none";

  document.getElementById("phonePeUpiDetails").style.display = "none";
  document.getElementById("googlePayUpiDetails").style.display = "none";
  document.getElementById("paytmWalletUpiDetails").style.display = "none";

  const selectedMethod = document.querySelector('input[name="payment"]:checked').value;

  if (selectedMethod === "PhonePe") {
    document.getElementById("phonePeUpiDetails").style.display = "block";
  } else if (selectedMethod === "GooglePay") {
    document.getElementById("googlePayUpiDetails").style.display = "block";
  } else if (selectedMethod === "Paytm") {
    document.getElementById("paytmWalletUpiDetails").style.display = "block";
  }
}

function submitPayment() {
  const name = document.getElementById("name").value.trim();
  const amount = document.getElementById("amount").value.trim();

  if (!name || !amount) {
    alert("Please fill in all required fields.");
    return;
  }

  alert("Payment successful! Redirecting to home page...");
  window.location.href = "index.html"; // update if needed
}

