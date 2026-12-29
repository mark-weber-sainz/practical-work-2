// Fictional answers. Each name matches a button's data-question-id.
const answers = {
  'vacation-policy': {
    text: 'Employees get 23 working days of paid holiday per year.',
    source: 'Source: HR_Handbook_2026.pdf, Page 8, paragraph 2'
  },
  'penalty-clause': {
    text: 'Late delivery costs 1% of the contract value per week, capped at 10%.',
    source: 'Source: Contrato_Servicios_2026.pdf, Page 14, paragraph 3'
  },
  'warranty-days': {
    text: 'The warranty lasts 90 days from delivery.',
    source: 'Source: Warranty_Terms_2026.pdf, Page 3, paragraph 1'
  }
};

const status = document.querySelector('#demo-status');
const chat = document.querySelector('#demo-chat');
const template = document.querySelector('#source-card-template');
const buttons = document.querySelectorAll('[data-question-id]');

if (status && chat && template) {
  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const answer = answers[button.dataset.questionId];
      if (!answer) return;

      status.hidden = false;                        // show "Searching..."
      buttons.forEach((b) => (b.disabled = true));  // stop double clicks

      setTimeout(() => {                            // wait, then answer
        const card = template.content.cloneNode(true); // copy the template
        const text = document.createElement('p');
        text.textContent = button.textContent + ' ' + answer.text;
        card.querySelector('.source-card').prepend(text);
        card.querySelector('.source-citation').textContent = answer.source;
        chat.append(card);

        status.hidden = true;
        buttons.forEach((b) => (b.disabled = false));
      }, 1200); // 1200 milliseconds = 1.2 seconds
    });
  });
}
