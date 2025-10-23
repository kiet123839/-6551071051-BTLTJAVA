const track = document.querySelector('.slide-track');
const slides = Array.from(document.querySelectorAll('.slide'));
const prev = document.getElementById('prev');
const next = document.getElementById('next');

let index = 0;
const visible = 5; // số ảnh hiển thị
let total = slides.length;
let slideWidth = slides[0] ? slides[0].offsetWidth : 0;
let slideMargin = 8; 

function updateDimensions() {
  if (slides[0]) {
    slideWidth = slides[0].offsetWidth;
    
    slideMargin = 8;
  }
}

function updateSlide() {
  if (!track || slides.length === 0) return;
  const move = -(index * (slideWidth + slideMargin));
  track.style.transform = `translateX(${move}px)`;
}

if (next) {
  next.addEventListener('click', () => {
    total = slides.length;
    if (index < total - visible) index++;
    else index = 0;
    updateSlide();
  });
}

if (prev) {
  prev.addEventListener('click', () => {
    total = slides.length;
    if (index > 0) index--;
    else index = Math.max(0, total - visible);
    updateSlide();
  });
}


let intervalId = null;
function startAuto() {
  stopAuto();
  intervalId = setInterval(() => {
    total = slides.length;
    index = (index < total - visible) ? index + 1 : 0;
    updateSlide();
  }, 3000);
}

function stopAuto() {
  if (intervalId) clearInterval(intervalId);
  intervalId = null;
}


const slider = document.querySelector('.slider');
if (slider) {
  slider.addEventListener('mouseenter', stopAuto);
  slider.addEventListener('mouseleave', startAuto);
}

window.addEventListener('resize', () => {
  updateDimensions();
  updateSlide();
});

// init
updateDimensions();
updateSlide();
startAuto();
