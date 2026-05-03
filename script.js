document.addEventListener('DOMContentLoaded', function () {
    const form = document.querySelector('.contact-form');
    if (!form) return;

    form.addEventListener('submit', function (event) {
        event.preventDefault();
        const button = form.querySelector('button[type="submit"]');
        button.textContent = 'Sending...';
        button.disabled = true;

        setTimeout(() => {
            button.textContent = 'Send inquiry';
            button.disabled = false;
            alert('Thank you! Your request has been received. We will contact you shortly.');
            form.reset();
        }, 900);
    });
});