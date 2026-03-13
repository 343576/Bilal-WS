checkoutForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const firstName = document.getElementById("firstName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const address = document.getElementById("address").value.trim();
  const postalCode = document.getElementById("postalCode").value.trim();
  const city = document.getElementById("city").value.trim();

  const cart = getCart();

  if (
    !firstName ||
    !lastName ||
    !email ||
    !phone ||
    !address ||
    !postalCode ||
    !city ||
    cart.length === 0 ||
    !isValidEmail(email)
  ) {
    errorMessage.style.display = "block";
    return;
  }

  errorMessage.style.display = "none";

  const orderNumber = generateOrderNumber();
  document.getElementById("generatedOrderNumber").textContent = orderNumber;

  localStorage.removeItem("cart");
  checkoutLayout.style.display = "none";
  successBox.style.display = "block";
});