document.addEventListener('DOMContentLoaded', function () {

    const orderButtons = document.querySelectorAll('.order-btn');

    orderButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            const itemName = button.getAttribute('data-item');
            alert('You ordered ' + itemName + '! Expect it soon.');
        });
    });

    const form = document.getElementById('contactForm');

    if (form) {
        form.addEventListener('submit', function (event) {
            event.preventDefault();

            const name = document.getElementById('nameInput').value;
            const message = document.getElementById('messageInput').value;

            alert('Thank you, ' + name + '! We received your message: "' + message + '"');

            form.reset();
        });
    }

});
