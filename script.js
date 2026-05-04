// TOGGLE CLASS
const navbarNav = document.querySelector('.navbar-nav');

// Ketika menu di klik
document.querySelector('#hamburger-menu').onclick = () => {
navbarNav.classList.toggle('active');
};

//Klik untuk menghilangkan sidebar
const hamburger=document.querySelector('#hamburger-menu');

document.addEventListener('click', function(e){
    if(!hamburger.contains(e.target) && !navbarNav.contains(e.target)){
        navbarNav.classList.remove('active');
    }
});

// document.querySelector('#shopping-cart').onclick = () => {
// navbarNav.classList.toggle('active');
// };

























