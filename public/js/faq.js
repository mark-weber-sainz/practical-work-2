// Opens and closes each FAQ answer.
const questions = document.querySelectorAll('.faq-question');

questions.forEach((question) => {
  // aria-controls holds the id of the answer that belongs to this button
  const answer = document.getElementById(question.getAttribute('aria-controls'));
  if (!answer) return;

  question.addEventListener('click', () => {
    const isOpen = question.getAttribute('aria-expanded') === 'true';
    question.setAttribute('aria-expanded', !isOpen); // changes the + / - icon
    answer.hidden = isOpen;                          // hide it if it was open
  });
});
