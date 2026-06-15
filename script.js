/*
    Store all slide elements in an array-like collection.
*/
const slides = document.querySelectorAll(".slide");

/*
    Store all navigation dots.
*/
const dots = document.querySelectorAll(".dot");

/*
    Track which slide is currently displayed.
*/
let currentIndex = 0;

/*
    Display a specific slide and update the active dot.
*/
function showSlide(index) {

    /*
        Remove active classes from all slides.
    */
    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    /*
        Remove active styling from all dots.
    */
    dots.forEach(dot => {
        dot.classList.remove("active-dot");
    });

    /*
        Show the selected slide.
    */
    slides[index].classList.add("active");

    /*
        Highlight the matching dot.
    */
    dots[index].classList.add("active-dot");

    /*
        Save the current slide index.
    */
    currentIndex = index;
}

/*
    Called when a user clicks a navigation dot.
*/
function currentSlide(index) {
    showSlide(index);
}

/*
    Move to the next slide.
    If we're at the last slide,
    loop back to the first slide.
*/
function nextSlide() {

    currentIndex++;

    if (currentIndex >= slides.length) {
        currentIndex = 0;
    }

    showSlide(currentIndex);
}

/*
    Initialize the first slide.
*/
showSlide(currentIndex);

/*
    Automatically advance to the next slide
    every 5000 milliseconds (5 seconds).
*/
setInterval(nextSlide, 5000);