const optionButtons = document.querySelectorAll('.option-btn');

// Add click event to each button
optionButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Deselect all buttons in the group
        optionButtons.forEach(btn => btn.classList.remove('selected'));
        
        // Select the clicked button
        button.classList.add('selected');
        
        // Get the selected value
        const selectedValue = button.getAttribute('data-value');
        console.log("Selected option:", selectedValue);
    });
});
