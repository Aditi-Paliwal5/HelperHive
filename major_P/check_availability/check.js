// Initial setup to show the first step and hide others
document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("step1-content").style.display = "block";
    document.getElementById("step2-content").style.display = "none";
    document.getElementById("step3-content").style.display = "none";
});

// Function to show the next step content without hiding the current one
function nextStep(currentStep) {
    document.getElementById(`step${currentStep + 1}-content`).style.display = "block";
}

// Validation for Step 1
function validateStep1() {
    const location = document.getElementById("locationInput").value.trim();
    const house = document.getElementById("house").value.trim();

    if (location === "" || house === "") {
        alert("Please fill out all required fields.");
    } else {
        nextStep(1);  // Show Step 2 without hiding Step 1
    }
}

// Validation for Step 2
function validateStep2() {
    const taskTimeSelected = document.querySelector('input[name="task-time"]:checked');

    if (!taskTimeSelected) {
        alert("Please select a task hour.");
    } else {
        nextStep(2);  // Show Step 3 without hiding Step 2
    }
}

// Validation for Step 3
function validateStep3() {
    const taskDetails = document.getElementById("task-details").value.trim();

    if (taskDetails === "") {
        alert("Please provide details for your task.");
    } else {
        submitForm();  // Submit form
    }
}

// Submit form
function submitForm() {
    alert("Form submitted!");
    // Additional submission logic here
}

// Check availability
document.getElementById("checkButton").addEventListener("click", function () {
    const location = document.getElementById("locationInput").value.trim();
    const resultDiv = document.getElementById("result");

    if (!location) {
        resultDiv.textContent = "Please enter a location.";
        resultDiv.style.color = "red";
        return;
    }

    fetch(`/api/checkAvailability?location=${encodeURIComponent(location)}`)
        .then(response => response.json())
        .then(data => {
            if (data.available) {
                resultDiv.textContent = `Services are available in ${location}.`;
                resultDiv.style.color = "green";
            } else {
                resultDiv.textContent = `Services are NOT available in ${location}.`;
                resultDiv.style.color = "red";
            }
        })
        .catch(error => {
            console.error("Error:", error);
            resultDiv.textContent = "An error occurred while checking availability.";
            resultDiv.style.color = "red";
        });
});
