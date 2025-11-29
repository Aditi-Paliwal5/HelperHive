let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.remove('active');
        dots[i].classList.remove('active');
        if (i === index) {
            slide.classList.add('active');
            dots[i].classList.add('active');
        }
    });
}

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentSlide = index;
        showSlide(currentSlide);
    });
});

// Auto slide
setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}, 3000);

function redirectToService(selectElement) {
    const service = selectElement.value;

    // Define URLs for each service
    const serviceLinks = {
        // Furniture Assembly
        "Bed Assembly": "../book_know/furniture_book.html",
        "Dresser/Desk Assembly": "../book_know/furniture_book.html",
        "Table Assembly": "../book_know/furniture_book.html",
        "Wardrobe Assembly": "../book_know/furniture_book.html",

        // Cleaning
        "Deep Cleaning": "../book_know/cleaning_book.html",
        "Move Cleaning": "../book_know/cleaning_book.html",
        "Move Out Cleaning": "../book_know/cleaning_book.html",
        "General House Cleaning": "../book_know/cleaning_book.html",

        // Mounting & Installing
        "Hang Mirror & Decor": "../book_know/install_book.html",
        "Install Blinds": "../book_know/install_book.html",
        "Mount & Anchor Install": "../book_know/install_book.html",
        "Shelves, Rod & Hooks Install": "../book_know/install_book.html",

          //Plumbing
        "Plumbing": "../book_know/plumbing.html",
        "Leakage": "../book_know/plumbing.html",
        "Water Issue": "../book_know/plumbing.html",
        "Drainage": "../book_know/plumbing.html",

         //Moving
        "Heavy Lifting & Loading": "../book_know/moving_book.html",
        "Trash & Furniture Removal": "../book_know/moving_book.html",
        "Trucked Assisted": "../book_know/moving_book.html",
        "Rearrange Furniture": "../book_know/moving_book.html",

        //Outdoor Cleaning
        "Yard Work": "../book_know/out_book.html",
        "Lawn Care": "../book_know/out_book.html",
        "Branch & Medget": "../book_know/out_book.html",
        "Gardening and Weeding": "../book_know/out_book.html",

        //Indoor Services
        "Wall Repair": "../book_know/indoor_book.html",
        "Flooring Repair": "../book_know/indoor_book.html",
        "Concrete and Brice Repair": "../book_know/indoor_book.html",
        "General Repair": "../book_know/indoor_book.html",

        //Painting
        "Indoor Painting": "../book_know/painting_book.html",
        "Outdoor Painting": "../book_know/painting_book.html",
        "Wallpapering": "../book_know/painting_book.html",
        "Wallpaper Removal": "../book_know/painting_book.html",

        //Outdoor Cleaning
        "Electrical Repair": "../book_know/Ec_book.html",
        "Appliences and Installation": "../book_know/Ec_book.html",
        "Wiring Repair": "../book_know/Ec_book.html",
        "Machine Repair": "../book_know/Ec_book.html"    
    };

    // If a valid service is selected, redirect to the corresponding URL
    if (serviceLinks[service]) {
        window.location.href = serviceLinks[service];
    }
}

        
        

 