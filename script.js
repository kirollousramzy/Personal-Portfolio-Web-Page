const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  formStatus.textContent = 'Message sent successfully.';
  formStatus.style.color = '#1f2125';

  contactForm.reset();
});
