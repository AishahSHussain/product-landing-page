const signupForm = document.getElementById('signup-form');

signupForm.addEventListener('submit', (e) => {
    e.preventDefault(); 

    const email = document.getElementById("newsletter-email").value;
    alert(`Thank you for signing up, ${email}!`);
    signupForm.reset();
});

const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById("contact-name").value;
    alert(`Thank you for your message, ${name}! We will get back to you soon.`);
    contactForm.reset();

});

// Cart functionality
let cartCount = 0; // Initialize cart count
const cartCountElement = document.getElementById('cart-count'); // Element to display cart count
const clearBasketBtn = document.getElementById('clear-basket-btn'); // Clear cart button
const notification = document.getElementById('cart-notification'); // element for cart notification
const selectBtn = document.querySelectorAll('.select-btn'); // get all select buttons with the class select-btn

selectBtn.forEach(button => {
    button.addEventListener('click', () => {
        cartCount++; // increment cart count
        cartCountElement.textContent = cartCount; // update cart count display

        notification.textContent = "Item added to cart!";
        notification.classList.remove('hidden'); //show notification
        notification.classList.add('show'); // 

        // Hide notification after 2 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            notification.classList.add('hidden');
        }, 2000);
    });
});

clearBasketBtn.addEventListener('click', () => {
    cartCount = 0; //reset cart count
    cartCountElement.textContent = cartCount; // update cart count display
    notification.textContent = "Cart cleared!";
    notification.classList.remove('hidden');
    notification.classList.add('show');

    // Hide notification after 2 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        notification.classList.add('hidden');
    }, 2000);

});

