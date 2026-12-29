// Checks the contact form. Nothing is sent anywhere.
const form = document.querySelector('#contact-form');
const message = document.querySelector('#form-message');

if (form && message) {
  form.addEventListener('submit', (event) => {
    event.preventDefault(); // stop the page reloading

    // checkValidity() tests the "required" and type="email" rules in the HTML
    if (!form.checkValidity()) {
      message.textContent = '';
      form.reportValidity(); // the browser points to the problem field
      return;
    }
    message.textContent = 'Thank you. This is a demo, so nothing was sent.';
    form.reset();
  });
  form.noValidate = true; // let the code above handle the checks
}
