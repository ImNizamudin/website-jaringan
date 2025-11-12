let currentSlide = 0;
const slides = document.querySelectorAll(".slide");
const sliderContainer = document.getElementById("slider");

function updateSliderPosition() {
  sliderContainer.style.transform = `translateX(-${currentSlide * 100}%)`;
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    updateSliderPosition();
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    updateSliderPosition();
}