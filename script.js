function configureLinks() {
  return {
    twitter: 'https://x.com',
    pumpFun: 'https://pump.fun/coin/6xiyAvNcphKuwykZmMReZ1S1k1j4YCC6AvWSznvQpump'
  };
}

const links = configureLinks();

document.querySelector('#twitter-link').href = links.twitter;
document.querySelector('#pump-link').href = links.pumpFun;

const CONTRACT_ADDRESS = '';

const modeButton = document.querySelector('#mode');
modeButton.addEventListener('click', () => {
  const active = document.body.classList.toggle('wayne-mode');
  modeButton.setAttribute('aria-pressed', String(active));
  document.querySelector('#mode-status').textContent = active
    ? 'WAYNE MODE ACTIVATED. THE HEAD KNOWS.'
    : 'click the button. trust the head.';
});

const television = document.querySelector('#television');
document.querySelectorAll('[data-channel]').forEach(button => {
  button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') === 'true') {
      return;
    }
    television.pause();
    television.src = `assets/vid${button.dataset.channel}.mp4`;
    television.load();
    document.querySelectorAll('[data-channel]').forEach(channel => {
      channel.setAttribute('aria-pressed', String(channel === button));
    });
  });
});

if (CONTRACT_ADDRESS) {
  document.querySelector('#contract').textContent = CONTRACT_ADDRESS;
  const copy = document.querySelector('#copy');
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    const status = document.querySelector('#copy-status');
    try {
      await navigator.clipboard.writeText(CONTRACT_ADDRESS);
      status.textContent = 'COPIED.';
    } catch {
      status.textContent = 'Select the address above and copy it manually.';
    }
  });
}
