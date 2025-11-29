const allSideMenu = document.querySelectorAll('#sidebar .side-menu.top li a');

allSideMenu.forEach(item=> {
	const li = item.parentElement;

	item.addEventListener('click', function () {
		allSideMenu.forEach(i=> {
			i.parentElement.classList.remove('active');
		})
		li.classList.add('active');
	})
});




// TOGGLE SIDEBAR
const menuBar = document.querySelector('#content nav .bx.bx-menu');
const sidebar = document.getElementById('sidebar');

menuBar.addEventListener('click', function () {
	sidebar.classList.toggle('hide');
})

const searchButton = document.querySelector('#content nav form .form-input button');
const searchButtonIcon = document.querySelector('#content nav form .form-input button .bx');
const searchForm = document.querySelector('#content nav form');

searchButton.addEventListener('click', function (e) {
	if(window.innerWidth < 576) {
		e.preventDefault();
		searchForm.classList.toggle('show');
		if(searchForm.classList.contains('show')) {
			searchButtonIcon.classList.replace('bx-search', 'bx-x');
		} else {
			searchButtonIcon.classList.replace('bx-x', 'bx-search');
		}
	}
})





if(window.innerWidth < 768) {
	sidebar.classList.add('hide');
} else if(window.innerWidth > 576) {
	searchButtonIcon.classList.replace('bx-x', 'bx-search');
	searchForm.classList.remove('show');
}


window.addEventListener('resize', function () {
	if(this.innerWidth > 576) {
		searchButtonIcon.classList.replace('bx-x', 'bx-search');
		searchForm.classList.remove('show');
	}
})



const switchMode = document.getElementById('switch-mode');

switchMode.addEventListener('change', function () {
	if(this.checked) {
		document.body.classList.add('dark');
	} else {
		document.body.classList.remove('dark');
	}
})

// Get the context of the canvas where the chart will be rendered
const ctx = document.getElementById('serviceChart').getContext('2d');

// Data for the chart
const serviceData = {
    labels: ['Plumbing', 'Gardening', 'Cleaning', 'Repairing Electrical Appliances'],
    datasets: [{
        label: 'Service Distribution',
        data: [25, 20, 30, 25],  // Example percentages or data points
        backgroundColor: [
            '#FF6384', // Plumbing color
            '#36A2EB', // Gardening color
            '#FFCE56', // Cleaning color
            '#4BC0C0'  // Repairing color
        ],
        hoverOffset: 4
    }]
};

// Config for the pie chart
const config = {
    type: 'pie',
    data: serviceData,
    options: {
        responsive: true,
        plugins: {
            legend: {
                position: 'top', // Position of the legend
                labels: {
                    font: {
                        size: 14 // Font size for legend labels
                    }
                }
            },
            tooltip: {
                callbacks: {
                    label: function(tooltipItem) {
                        const label = tooltipItem.label || '';
                        const value = tooltipItem.raw;
                        return `${label}: ${value}%`;
                    }
                }
            }
        }
    }
};

// Create the chart
const serviceChart = new Chart(ctx, config);
