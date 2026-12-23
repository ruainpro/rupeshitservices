// Contact details, and the message that is written for the visitor.

const { contact } = CONTENT;
const whatsappLink = 'https://wa.me/' + contact.phoneNumber.replace(/\D/g, '');

// Fills in the details everywhere. In index.html, use data-contact="phone" or "email" for text,
// and data-contact-link="whatsapp", "phone" or "email" for links.
findAll('[data-contact="phone"]').forEach((element) => (element.textContent = contact.phoneShown));
findAll('[data-contact="email"]').forEach((element) => (element.innerHTML = contact.email.replace('@', '@<wbr>')));
findAll('[data-contact-link="whatsapp"]').forEach((link) => (link.href = whatsappLink));
findAll('[data-contact-link="phone"]').forEach((link) => (link.href = 'tel:' + contact.phoneNumber));
findAll('[data-contact-link="email"]').forEach((link) => (link.href = 'mailto:' + contact.email));

function updateMessage() {
  const names = plannedNames();
  const shopName = state.shopName.trim();
  const message = [
    `Hi ${contact.ownerFirstName}, this is ${state.customerName || '...'} from ${shopName || '...'}.`,
    state.customerProblem && `First thing to fix: ${state.customerProblem}`,
    names.length && `I'm interested in: ${names.join(', ')}.`,
    state.bestTime ? `Could we talk one ${state.bestTime}?` : 'When could we talk?',
  ]
    .filter(Boolean)
    .join('\n\n');

  byId('message').textContent = message;
  byId('messageStatus').textContent = '';

  const text = encodeURIComponent(message);
  const subject = encodeURIComponent('Help for ' + (shopName || 'my shop'));
  byId('sendWhatsapp').href = `${whatsappLink}?text=${text}`;
  byId('sendText').href = `sms:${contact.phoneNumber}?&body=${text}`;
  byId('sendEmail').href = `mailto:${contact.email}?subject=${subject}&body=${text}`;
}

function updateBestTime() {
  setPressed(findAll('[data-time]'), (button) => button.dataset.time === state.bestTime);
}

byId('customerName').addEventListener('input', (event) => {
  state.customerName = event.target.value;
  updateMessage();
});
byId('customerProblem').addEventListener('input', (event) => {
  state.customerProblem = event.target.value;
  updateMessage();
});
onClick(byId('bestTime'), '[data-time]', (button) => {
  state.bestTime = state.bestTime === button.dataset.time ? '' : button.dataset.time;
  updateBestTime();
  updateMessage();
});
byId('copyMessage').addEventListener('click', () => {
  const status = (text) => (byId('messageStatus').textContent = text);
  navigator.clipboard.writeText(byId('message').textContent).then(
    () => status('Copied. Paste it anywhere.'),
    () => status('Copying was blocked. Select the text instead.'),
  );
});

whenVisible(
  [byId('contact')],
  (visible) => {
    contactOnScreen = visible;
    updatePlanBar();
  },
  { rootMargin: '0px 0px -30% 0px' },
);
