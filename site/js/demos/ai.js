// AI demo: a customer asks, AI writes a reply, and the owner sends it.

let replyNumber = 0; // so an old reply stops typing when a new one starts

function questionsAndReplies() {
  const shop = currentShop();
  const item = shop.items[0];
  return [
    { question: 'Are you open on Sunday?', reply: 'Yes, we are open Sunday from 10 to 5. See you then!' },
    {
      question: `What do you charge for ${item.name.toLowerCase()}?`,
      reply: `It's ${dollarsCents(item.price)}${shop.taxRate ? ' plus tax' : ''}. Would you like us to have it ready for you?`,
    },
    {
      question: 'Do you have parking?',
      reply: 'Yes, there is free parking behind the shop. The back door is open all day.',
    },
  ];
}

function askQuestion(chosen) {
  const thisReply = ++replyNumber;
  const list = questionsAndReplies();
  const { question, reply } = list[chosen];
  choiceButtons(
    byId('aiQuestions'),
    list.map((item) => item.question),
    (i) => i === chosen,
    askQuestion,
  );

  const chat = byId('aiChat');
  chat.innerHTML = `<p class="question">${question}</p><p class="answer draft"></p><div class="chat-status"><span>AI is writing</span></div>`;
  const answer = chat.querySelector('.answer');
  const finish = () => {
    chat.querySelector('.chat-status').innerHTML =
      '<button class="btn" id="sendReply">Looks right, send it</button><span>Nothing is sent until you say so.</span>';
  };
  if (reducedMotion) {
    answer.textContent = reply;
    return finish();
  }
  let letters = 0;
  const type = () => {
    if (thisReply !== replyNumber) return;
    answer.textContent = reply.slice(0, ++letters);
    if (letters < reply.length) setTimeout(type, 24);
    else finish();
  };
  setTimeout(type, 600);
}

onClick(byId('aiChat'), '#sendReply', () => {
  byId('aiChat').querySelector('.answer').classList.remove('draft');
  byId('aiChat').querySelector('.chat-status').textContent = 'Sent. That took you one tap.';
});
