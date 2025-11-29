// Initial setup to show the first step and hide others
document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("step1-content").style.display = "block";
    document.getElementById("step2-content").style.display = "none";
    document.getElementById("step3-content").style.display = "none";

    // Add Google Places Autocomplete
    const locationInput = document.getElementById('locationAutocomplete');
    const suggestionsContainer = document.getElementById('locationSuggestions');
    
    let timeoutId;

    locationInput.addEventListener('input', function() {
        clearTimeout(timeoutId);
        const query = this.value;

        if (query.length < 3) {
            suggestionsContainer.style.display = 'none';
            return;
        }

        timeoutId = setTimeout(() => {
            fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&countrycodes=in`)
                .then(response => response.json())
                .then(data => {
                    suggestionsContainer.innerHTML = '';
                    if (data.length > 0) {
                        data.forEach(place => {
                            const div = document.createElement('div');
                            div.className = 'suggestion-item';
                            div.textContent = place.display_name;
                            div.addEventListener('click', () => {
                                locationInput.value = place.display_name;
                                suggestionsContainer.style.display = 'none';
                            });
                            suggestionsContainer.appendChild(div);
                        });
                        suggestionsContainer.style.display = 'block';
                    } else {
                        suggestionsContainer.style.display = 'none';
                    }
                })
                .catch(error => {
                    console.error('Error fetching locations:', error);
                });
        }, 300);
    });

    // Hide suggestions when clicking outside
    document.addEventListener('click', function(e) {
        if (!locationInput.contains(e.target) && !suggestionsContainer.contains(e.target)) {
            suggestionsContainer.style.display = 'none';
        }
    });
});

// Function to show the next step content without hiding the current one
function nextStep(currentStep) {
    document.getElementById(`step${currentStep + 1}-content`).style.display = "block";
}

// Validation for Step 1
function validateStep1() {
    const location = document.getElementById("locationAutocomplete").value.trim();
    const house = document.getElementById("house").value.trim();

    if (location === "" || house === "") {
        alert("Please fill out all required fields.");
    } else {
        nextStep(1);
    }
}

// Validation for Step 2
function validateStep2() {
    const taskTimeSelected = document.querySelector('input[name="tasktime"]:checked');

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