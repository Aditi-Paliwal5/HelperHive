// Get the modal and close button
const modal = document.getElementById("successModal");
const closeBtn = document.getElementById("closeBtn");

// Close modal on button click
closeBtn.addEventListener("click", () => {
    modal.style.display = "none"; // Hide the modal
});

// Optional: Automatically show the modal on page load
window.addEventListener("load", () => {
    modal.style.display = "flex"; // Show the modal
});
