//  SEARCH FORM VALIDATION
document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault(); // Page refresh hone se rokne ke liye

    // User ne kya select kiya wo pakro
    const locationValue = document.querySelector('input[placeholder*="New York"]').value.toLowerCase();
    const typeValue = document.querySelector('select').value.toLowerCase();

    const catalogSlides = document.querySelectorAll('.slide');
    let found = false;

    catalogSlides.forEach(slide => {
        const altText = slide.getAttribute('alt').toLowerCase();
        
        // Agar Location ya Type image ke alt text mein hai
        if (altText.includes(locationValue) && altText.includes(typeValue)) {
            slide.style.display = "block";
            if (!found) {
                // Pehli milne wali image ko active kar do
                catalogSlides.forEach(s => s.classList.remove('active'));
                slide.classList.add('active');
                found = true;
            }
        } else {
            slide.style.display = "none";
        }
    });

    // Agar koi property na mile
    if (!found) {
        alert("No properties found for this criteria. Showing all.");
        catalogSlides.forEach(s => {
            s.style.display = "block";
        });
    }
});

// CONTACT FORM VALIDATION

const contactForm = document.querySelector('.contact-form-box form');
const submitBtn = document.querySelector('.submit-btn');

contactForm.addEventListener('submit', function() {
  submitBtn.innerText = "Sending...";
  submitBtn.style.opacity = "0.8";
  // Formspree khud hi message bhej kar redirect kar dega
});