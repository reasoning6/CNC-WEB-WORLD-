const navbtn = document.querySelector('#nav-menu');
const popupMenu = document.querySelector('#popup-menu');
const closeBtn = document.querySelector('#close');

// navbtn.addEventListener('click',()=>{
//     popupMenu.Style.opacity='1';
//     popupMenu.Style.visibility='visible';
//     popupMenu.Style.transform='translateX(0%)';
// })

// closeBtn.addEventListener('click',()=>{
//      popupMenu.Style.opacity='0';
//     popupMenu.Style.visibility='hidden';
//     popupMenu.Style.transform='translateX(100%)';
// })

navbtn.addEventListener('click', () => {
    popupMenu.classList.add('active');
})
closeBtn.addEventListener('click', () => {
    popupMenu.classList.remove('active');
})



const slides = document.querySelectorAll(".slide");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let currentSlide = 0;

function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.remove("active");
    });
    slides[index].classList.add("active");
}

nextBtn.addEventListener("click", () => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
});

prevBtn.addEventListener("click", () => {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
});

// Optional: Auto - slide
setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);

}, 2000);

window.addEventListener("DOMContentLoaded", () => {
    showSlide(currentSlide);
});




// slider
  var swiper = new Swiper(".mySwiper", {
      slidesPerView: 3,
      spaceBetween: 30,
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      autoplay: {
        delay: 2500,
        disableOnInteraction: false,
      },
    });
     




// slider
// studentswiper
 var swiper = new Swiper(".studentswiper", {
      effect: "coverflow",
      grabCursor: true,
      centeredSlides: true,
      slidesPerView: "auto",
      coverflowEffect: {
        rotate: 50,
        stretch: 0,
        depth: 100,
        modifier: 1,
        slideShadows: true,
      },
      pagination: {
        el: ".swiper-pagination",
      },
      autoplay: {
        delay: 2500,
        disableOnInteraction: false,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
    });
// studentswiper