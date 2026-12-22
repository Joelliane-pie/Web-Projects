const toggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('.nav-links');

function setMenu(open) {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open);
    toggle.textContent = open ? '✕' : '☰';
}

toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));

// Close when clicking outside, choosing a link, or pressing Escape
document.addEventListener('click', (e) => {
    if (!toggle.contains(e.target) && !menu.contains(e.target)) setMenu(false);
});
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

// Check-in / Check-out form -> WhatsApp
const bookingForm = document.getElementById('bookingForm');

if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const room = document.getElementById('roomType').value;
        const checkIn = document.getElementById('checkIn').value;
        const checkOut = document.getElementById('checkOut').value;
        const guests = document.getElementById('guestCount').value;

        const message =
            `Hi! I'd like to check availability for the ${room}.\n` +
            `Check-in: ${checkIn}\n` +
            `Check-out: ${checkOut}\n` +
            `Guests: ${guests}`;

        const whatsappNumber = '233544202227'; // Replace with client's number
        const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
    });
}