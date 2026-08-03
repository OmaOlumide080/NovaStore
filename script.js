const slides = document.querySelector('.slides');
const images = document.querySelectorAll('.slides img');

let index = 0;

document.getElementById('next').onclick = () => {
  index = (index + 1) % images.length;
  updateSlide();
};

document.getElementById('prev').onclick = () => {
  index = (index - 1 + images.length) % images.length;
  updateSlide();
};

function updateSlide() {
  slides.style.transform = `translateX(-${index * 100}%)`;
}