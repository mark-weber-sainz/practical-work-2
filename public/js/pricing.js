// A checkbox switches the Pro price between monthly and annual billing.
const annual = document.querySelector('#annual-billing');
const price = document.querySelector('#pro-price');

if (annual && price) {
  const update = () => {
    price.textContent = annual.checked
      ? '€39/month, billed annually'
      : '€49/month';
  };
  annual.addEventListener('change', update);
  update(); // set the right price when the page loads
}
