(() => {
  const bar = document.querySelector('.seed-bar');
  const search = document.querySelector('#find-lead');
  const games = [...bar.querySelectorAll('button')];
  const sections = [...document.querySelectorAll('.seed-group')];
  const empty = document.querySelector('.seed-no-match');
  const feedback = document.querySelector('.seed-feedback');
  const normalize = text => text.toLowerCase().replace(/[^a-z0-9]/g, '');
  let game = 'all';
  let timer;

  function refresh() {
    feedback.textContent = '';
    const term = normalize(search.value);
    let total = 0;
    for (const button of games) {
      button.setAttribute('aria-pressed', String(button.value === game));
    }
    for (const section of sections) {
      const showGame = game === 'all' || section.id === game;
      let count = 0;
      for (const card of section.querySelectorAll('li')) {
        const name = normalize(card.querySelector('h3').textContent);
        const seed = card.querySelector('button').value;
        card.hidden = !showGame || !(name.includes(term) || seed === term);
        if (!card.hidden) count++;
      }
      section.hidden = !count;
      section.querySelector('small').textContent = count + (count === 1 ? ' hero' : ' heroes');
      total += count;
    }
    empty.hidden = total !== 0;
    document.querySelector('#seed-count').textContent = total + (total === 1 ? ' matching hero' : ' matching heroes');
  }

  function update(nextGame) {
    game = nextGame;
    // Remove stale deep links when the player starts a different search.
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    refresh();
    if (bar.getBoundingClientRect().top <= document.querySelector('.top').offsetHeight + 1)
      document.querySelector('#seed-start').scrollIntoView({block:'start'});
  }

  function revealLink() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target || !target.matches('.seed-group, .seed-grid li')) return;
    search.value = '';
    game = target.matches('.seed-group') ? target.id : 'all';
    refresh();
    requestAnimationFrame(() => target.scrollIntoView({block:'start'}));
  }

  games.forEach(button => button.addEventListener('click', () => update(button.value)));
  search.addEventListener('input', () => update(game));
  empty.querySelector('button').addEventListener('click', () => {
    search.value = '';
    update('all');
    search.focus();
  });
  function announce(text) {
    clearTimeout(timer);
    feedback.textContent = text;
    timer = setTimeout(() => { feedback.textContent = ''; }, 3000);
  }

  for (const button of document.querySelectorAll('.seed-number')) {
    button.disabled = false;
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(button.value);
        announce('Seed ' + button.value + ' copied for ' + button.closest('li').querySelector('h3').textContent);
      } catch {
        const range = document.createRange();
        range.selectNodeContents(button.querySelector('span'));
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        announce('Seed ' + button.value + ' selected. Use Copy or enter it in the launcher.');
      }
    });
  }
  bar.hidden = false;
  refresh();
  revealLink();
  addEventListener('hashchange', revealLink);
})();
