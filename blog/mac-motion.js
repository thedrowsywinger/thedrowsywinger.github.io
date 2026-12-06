const preview = document.querySelector('[data-mac-motion]');
if (preview) {
  const controls = preview.querySelector('.mac-motion__controls');
  const choices = [...controls.querySelectorAll('[aria-controls]')];
  const play = controls.querySelector('.mac-motion__replay');
  let selected = choices[0];

  function replay() {
    const scene = document.getElementById(selected.getAttribute('aria-controls'));
    scene.classList.remove('is-playing');
    // Commit the static frame so the browser restarts the CSS animation.
    void scene.offsetWidth;
    scene.classList.add('is-playing');
    play.textContent = 'Replay preview';
  }

  for (const choice of choices) {
    choice.addEventListener('click', () => {
      const previous = document.getElementById(selected.getAttribute('aria-controls'));
      previous.classList.remove('is-playing');
      previous.hidden = true;
      selected.setAttribute('aria-pressed', 'false');
      selected = choice;
      selected.setAttribute('aria-pressed', 'true');
      document.getElementById(selected.getAttribute('aria-controls')).hidden = false;
      replay();
    });
  }

  play.addEventListener('click', replay);
  controls.hidden = false;
}
