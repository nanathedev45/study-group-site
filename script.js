const menuButton = document.querySelector('.menu-button');
const mainNav = document.querySelector('.main-nav');

if (menuButton && mainNav) {
    menuButton.addEventListener('click', function () {
        const isOpen = mainNav.classList.toggle('open');
        menuButton.setAttribute('aria-expanded', isOpen);
    });
}

const signupForm = document.querySelector('#signup-form');
if (signupForm) {
    signupForm.addEventListener('submit', function (event) {
        event.preventDefault();
        const nameInput = document.querySelector('#name');
        const emailInput = document.querySelector('#email');
        const message = document.querySelector('#form-message');

        if (!nameInput.value.trim()) {
            message.textContent = 'Please enter your name.';
            nameInput.focus();
        } else if (!emailInput.checkValidity()) {
            message.textContent = 'Please enter a valid email address.';
            emailInput.focus();
        } else {
            message.textContent = 'Thanks, ' + nameInput.value.trim() + '! Your seat is saved.';
            signupForm.reset();
        }
    });
}
