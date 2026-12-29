// Opens and closes the menu when the Menu button is clicked.
const toggle = document.querySelector('.nav-toggle'); // find the button
const nav = document.querySelector('#main-nav');      // find the menu

if (toggle && nav) { // only run if this page has both
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');   // add or remove the "open" class
    toggle.setAttribute('aria-expanded', open);  // tell screen readers
  });
}
