const menu = document.querySelector('.menu-icon')
const nav = document.querySelector('nav')
let cuisineItems = document.querySelectorAll(".cuisine-item");

menu.addEventListener('click', () => {
    nav.classList.toggle('active')
    if (nav.classList.contains('active')) {
        menu.innerHTML = '<i class="fa-solid fa-xmark"></i>'
    } else {
        menu.innerHTML = '<i class="fa-solid fa-bars"></i>'
    }
})

if (window.innerWidth > 510) {
    cuisineItems.forEach(item => item.removeAttribute("data-aos"));
} else {
    cuisineItems.forEach(item => item.setAttribute("data-aos", "fade-up"));
}


AOS.init();