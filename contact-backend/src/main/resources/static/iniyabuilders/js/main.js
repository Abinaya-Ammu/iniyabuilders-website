// Contact form submission
async function sendEmail(event) {
  event.preventDefault(); // Stop normal form submission

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("number").value;
  const subject = document.getElementById("subject").value;
  const message = document.getElementById("message").value;

  try {
    const response = await fetch("http://localhost:8081/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, phone, subject, message })
    });

    if (response.ok) {
      alert("✅ Message sent successfully!");
      document.getElementById("contactForm").reset();
    } else {
      alert("❌ Failed to send message. Please try again.");
    }
  } catch (error) {
    alert("⚠️ Error sending message. Make sure backend is running.");
    console.error(error);
  }
}

// Attach listener to form
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", sendEmail);
  }
});
