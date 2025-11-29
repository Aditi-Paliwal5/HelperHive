const input = document.getElementById('city-input'); 
        const modalInput = document.getElementById('modal-city-input'); 
        const suggestionsList = document.getElementById('suggestions'); 
        const selectedCity = document.getElementById('selected-city'); 
        const modal = document.getElementById('cityModal'); 
        const modalContent = document.querySelector('.modal-content'); 
        const closeBtn = document.querySelector('.close'); 
 
        let debounceTimer; 
         
 
        input.addEventListener('click', openModal); 
        closeBtn.addEventListener('click', closeModal); 
        window.addEventListener('click', (event) => { 
            console.log(modal) 
            if (event.target === modal) { 
                closeModal(); 
            } 
        }); 
 
        function openModal() { 
            modal.style.display = 'block'; 
            setTimeout(() => { 
                modalContent.classList.add('show'); 
            }, 10); 
            modalInput.focus(); 
        } 
 
        function closeModal() { 
            modalContent.classList.remove('show'); 
            setTimeout(() => { 
                modal.style.display = 'none'; 
            }, 300); 
        } 
 
        modalInput.addEventListener('input', function() { 
            clearTimeout(debounceTimer); 
            debounceTimer = setTimeout(() => { 
                const query = this.value; 
                if (query.length > 1) { 
                    fetchCities(query); 
                } else { 
                    suggestionsList.innerHTML = ''; 
                } 
            }, 300); 
        }); 
 
        function fetchCities(query) {
            const apiKey = '4436bca8d78545238edba59e4ec87b8e';  
             
            const url = `https://api.opencagedata.com/geocode/v1/json?q=${encodeURIComponent(query)}&key=${apiKey}&limit=5`;
        
            fetch(url)
                .then(response => response.json())
                .then(data => {
                    console.log(data.results);
                     displaySuggestions(data.results);
                })
                .catch(error => {
                    console.error('Error fetching suggestions:', error);
                });
        }

        function displaySuggestions(cities) {
            console.log(cities)
             suggestionsList.innerHTML = '';
             cities.forEach(city => {
                 const li = document.createElement('li');
                 li.textContent = `${city.formatted}`;
                 li.addEventListener('click', () => {
                     input.value = city.formatted;
                     selectedCity.textContent = `Selected: ${city.formatted}`;
                     closeModal();
                 });
                 suggestionsList.appendChild(li);
             });
        }

        function navigateToPage(){
            window.location.href="/major_p/become a tasker/become.html";
        }
 
        