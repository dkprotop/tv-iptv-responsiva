// animação ao rolar
const elements = document.querySelectorAll('.fade-in');

window.addEventListener('scroll', () => {
    elements.forEach(el => {
        const top = el.getBoundingClientRect().top;

        if (top < window.innerHeight - 50) {
            el.classList.add('show');
        }
    });
});

// carregar já visível
window.dispatchEvent(new Event('scroll'));

const form = document.querySelector('.contact-form');
const msg = document.getElementById('msg-sucesso');

form.addEventListener('submit', function () {
    msg.style.display = 'block';
});

