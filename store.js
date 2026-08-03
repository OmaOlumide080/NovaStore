const track = document.querySelector('.carousel-track');
const cards = document.querySelectorAll('.card');
const next = document.querySelector('.next');
const prev = document.querySelector('.prev');

let index = 0;

next.addEventListener('click', () => {
  if (index < cards.length - getVisibleCards()) {
    index++;
    updateCarousel();
  }
});

prev.addEventListener('click', () => {
  if (index > 0) {
    index--;
    updateCarousel();
  }
});

function updateCarousel(){
  const width = cards[0].offsetWidth + 20;
  track.style.transform = `translateX(-${index * width}px)`;
}

/* 🔥 detect how many cards are visible */
function getVisibleCards() {
  const containerWidth = document.querySelector('.carousel').offsetWidth;
  const cardWidth = cards[0].offsetWidth + 20;
  return Math.floor(containerWidth / cardWidth);
}

/* ================= PRODUCT MODAL ================= */

const modal = document.getElementById("productModal");

function openModal(img, title, price, desc){

    document.getElementById("modalImg").src = img;
    document.getElementById("modalTitle").innerText = title;
    document.getElementById("modalPrice").innerText = price;
    document.getElementById("modalDesc").innerText = desc;

    modal.classList.add("active");
}

function closeModal(){
    modal.classList.remove("active");
}

/* CLOSE WHEN CLICKING OUTSIDE */

window.addEventListener("click", (e)=>{

    if(e.target === modal){
        closeModal();
    }

});


/* ================= FLASH SALE COUNTDOWN ================= */
/* ================= FLASH SALE COUNTDOWN ================= */

/* Set sale end time */
const saleEnd = new Date().getTime() + (12 * 60 * 60 * 1000);

/* Elements */
const hourEl = document.getElementById("hours");
const minuteEl = document.getElementById("minutes");
const secondEl = document.getElementById("seconds");

const timer = setInterval(() => {

    const now = new Date().getTime();

    const distance = saleEnd - now;

    /* Time calculations */
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    /* Display */
    hourEl.innerText = String(hours).padStart(2, "0");
    minuteEl.innerText = String(minutes).padStart(2, "0");
    secondEl.innerText = String(seconds).padStart(2, "0");

    /* When countdown finishes */
    if(distance < 0){

        clearInterval(timer);

        hourEl.innerText = "00";
        minuteEl.innerText = "00";
        secondEl.innerText = "00";

    }

}, 1000);