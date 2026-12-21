let orderItems = [];

const addButtons = document.querySelectorAll(".add-button");
const orderCount = document.getElementById("orderCount");

addButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    orderItems.push(button.dataset.item);
    orderCount.textContent =
      "Your order: " +
      orderItems.length +
      " item(s) — " +
      orderItems.join(", ");
    button.textContent = "Added!";
  });
});

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const formMessage = document.getElementById("formMessage");

  if (name === "" || email === "" || message === "") {
    formMessage.style.color = "#b3261e";
    formMessage.textContent = "Please fill in all fields.";
  } else {
    formMessage.style.color = "#28734b";
    formMessage.textContent =
      "Thank you, " + name + "! Your message has been received.";
    contactForm.reset();
  }
});
