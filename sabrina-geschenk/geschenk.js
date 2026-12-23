const button = document.querySelector('#oeffnen');
const boxButton = document.querySelector('#box-oeffnen');
const hero = document.querySelector('.auftakt');
const deckel = document.querySelector('.deckel');
const content = document.querySelector('#inhalt');
const film = document.querySelector('#film');
const title = document.querySelector('#filmtitel');
const video = document.querySelector('#video');
const playButton = document.querySelector('#filmstart');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function goToFilm() {
  title.focus({ preventScroll: true });
  film.scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth', block: 'start' });
}

function playFilm() {
  video.play().catch(() => {
    // Browsers can require a second, direct playback gesture.
    playButton.hidden = false;
  });
}

function openGift() {
  if (!content.hidden) {
    goToFilm();
    return;
  }
  if (hero.classList.contains('auf')) return;

  hero.classList.add('auf');
  button.disabled = true;
  boxButton.disabled = true;
  button.firstElementChild.textContent = 'Geschenk wird geöffnet …';

  let timeout;
  function reveal() {
    clearTimeout(timeout);
    deckel.removeEventListener('animationend', reveal);
    content.hidden = false;
    playButton.hidden = false;
    for (const control of [button, boxButton]) {
      control.disabled = false;
      control.setAttribute('aria-expanded', 'true');
    }
    button.firstElementChild.textContent = 'Zum Film';
    boxButton.setAttribute('aria-label', 'Zum Film');
    goToFilm();
    playFilm();
  }

  if (reducedMotion.matches) {
    reveal();
  } else {
    deckel.addEventListener('animationend', reveal, { once: true });
    timeout = window.setTimeout(reveal, 900);
  }
}

video.addEventListener('playing', () => { playButton.hidden = true; });
playButton.addEventListener('click', playFilm);
button.addEventListener('click', openGift);
boxButton.addEventListener('click', openGift);
