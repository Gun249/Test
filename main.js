let slideIndex = 0;
const slides = document.querySelectorAll('.portfolio-slider .slide');
const prevBtn = document.querySelector('.portfolio-slider .prev');
const nextBtn = document.querySelector('.portfolio-slider .next');

function showSlide(n) {
  slides.forEach(slide => (slide.style.display = 'none'));  // ซ่อนสไลด์ทั้งหมด
  if (n >= slides.length) slideIndex = 0;   // ถ้าเลยสไลด์สุดท้าย → วนกลับสไลด์แรก
  if (n < 0) slideIndex = slides.length - 1;    // ถ้าย้อนเกิน → วนไปสไลด์สุดท้าย
  slides[slideIndex].style.display = 'block'; // แสดงสไลด์ที่ถูกเลือก
}

// autoplay
function autoShowSlides() {
  slideIndex++;
  showSlide(slideIndex);
  setTimeout(autoShowSlides, 4000); // เปลี่ยนภาพทุก 4 วินาที
}

// ปุ่มกด
prevBtn.addEventListener('click', () => {
  slideIndex--;
  showSlide(slideIndex);
});

nextBtn.addEventListener('click', () => {
  slideIndex++;
  showSlide(slideIndex);
});

document.addEventListener('DOMContentLoaded', () => {
  showSlide(slideIndex);
  autoShowSlides(); // เริ่มหมุนอัตโนมัติ
});

