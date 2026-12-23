// Security demo: a thief has the password, but the owner's phone has the final say.

let attempt = 0; // counts attempts, so an old one can't interrupt a new one

function updateOwnerEmail(name) {
  const address = name.toLowerCase().replace(/[^a-z0-9]/g, '') || 'shop';
  byId('ownerEmail').textContent = `owner@${address}.example`;
}

function signInAsThief() {
  const thisAttempt = ++attempt;
  const letters = 9;
  byId('laptop').className = 'laptop';
  byId('phoneAlert').classList.remove('showing');
  byId('passwordDots').innerHTML = '';
  byId('signInResult').textContent = '';

  for (let i = 0; i < letters; i++) {
    setTimeout(
      () => {
        if (thisAttempt === attempt) byId('passwordDots').insertAdjacentHTML('beforeend', '<i></i>');
      },
      reducedMotion ? 0 : i * 90,
    );
  }
  setTimeout(
    () => {
      if (thisAttempt !== attempt) return;
      byId('signInResult').textContent = "Right password. Now waiting for the owner's phone.";
      byId('phoneAlert').classList.add('showing');
      replay(byId('ownerPhone'), 'buzz');
    },
    reducedMotion ? 50 : 1150,
  );
}

function answerPhone(allowed) {
  attempt++;
  byId('phoneAlert').classList.remove('showing');
  byId('laptop').className = 'laptop ' + (allowed ? 'let-in' : 'blocked');
  byId('signInResult').textContent = allowed
    ? "They're in. That's why we practise this together before I finish."
    : 'Blocked. Your account is safe, and you know to change the password.';
}

byId('thiefButton').addEventListener('click', signInAsThief);
byId('blockButton').addEventListener('click', () => answerPhone(false));
byId('allowButton').addEventListener('click', () => answerPhone(true));
