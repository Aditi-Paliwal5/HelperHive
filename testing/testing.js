document.getElementById('checkButton').addEventListener('click', function() {
    const location = document.getElementById('locationInput').value.trim();
    const resultDiv = document.getElementById('result');

    if (!location) {
        resultDiv.textContent = 'Please enter a location.';
        resultDiv.style.color = 'red';
        return;
    }

    fetch(`/api/checkAvailability?location=${encodeURIComponent(location)}`)
        .then(response => response.json())
        .then(data => {
            if (data.available) {
                resultDiv.textContent = `Services are available in ${location}.`;
                resultDiv.style.color = 'green';
            } else {
                resultDiv.textContent = `Services are NOT available in ${location}.`;
                resultDiv.style.color = 'red';
            }
        })
        .catch(error => {
            console.error('Error:', error);
            resultDiv.textContent = 'An error occurred while checking availability.';
            resultDiv.style.color = 'red';
        });
});
