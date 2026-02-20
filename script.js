const leadForm = document.getElementById('lead-form');
const formMessage = document.getElementById('form-message');

if (leadForm && formMessage) {
  leadForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = leadForm.email.value.trim();

    formMessage.textContent = `Thanks, ${email}! We'll be in touch shortly.`;
    leadForm.reset();
  });
}
