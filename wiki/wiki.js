const topics = document.querySelector('#topic-nav');
const toggle = document.querySelector('#topics-button');
const mobile = matchMedia('(max-width: 680px)');
function setCollapsed(collapsed) {
  topics.dataset.collapsed = String(collapsed);
  toggle.setAttribute('aria-expanded', String(!collapsed));
}
setCollapsed(mobile.matches);
mobile.addEventListener('change', event => setCollapsed(event.matches));
toggle.addEventListener('click', () => setCollapsed(topics.dataset.collapsed !== 'true'));

const outline = [...document.querySelectorAll('.toc a')];
function highlightHeading() {
  if (!outline.length) return;
  let current = outline[0];
  const threshold = document.querySelector('.top').offsetHeight + 55;
  for (const link of outline) {
    if (document.querySelector(link.hash).getBoundingClientRect().top <= threshold) current = link;
  }
  if (window.scrollY > 0 && window.scrollY + innerHeight >= document.documentElement.scrollHeight - 3) {
    current = outline.at(-1);
  }
  for (const link of outline) {
    if (link === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
addEventListener('scroll', highlightHeading, {passive:true});
addEventListener('load', highlightHeading);

const dialog = document.querySelector('#search-dialog');
const input = document.querySelector('#search-input');
const trigger = document.querySelector('#open-search');
const results = document.querySelector('#search-results');
const status = document.querySelector('#search-status');
const searchable = window.starsWikiSearch;
function findPages() {
  const query = input.value.trim().toLowerCase();
  const matches = query ? searchable.filter(([title, , category]) => query.split(/\s+/).every(word => (title + ' ' + category).toLowerCase().includes(word))) : searchable.filter(([, href, category, heading]) => !heading && category !== 'Spoilers' && !href.includes('#'));
  results.replaceChildren(...matches.map(([title, href, category]) => {
    const link = document.createElement('a');
    const label = document.createElement('span');
    label.textContent = category;
    link.href = href;
    link.append(title, label);
    link.addEventListener('click', () => dialog.close());
    return link;
  }));
  status.textContent = matches.length ? matches.length + (matches.length === 1 ? ' result' : ' results') : 'No matching pages or headings.';
}
function openSearch() {
  dialog.showModal();
  input.value = '';
  findPages();
  input.focus();
}
trigger.addEventListener('click', openSearch);
document.querySelector('#close-search').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => trigger.focus({preventScroll:true}));
input.addEventListener('input', findPages);
input.addEventListener('keydown', event => {
  if (event.key === 'Enter' || event.key === 'ArrowDown') {
    const first = results.querySelector('a');
    if (!first) return;
    event.preventDefault();
    if (event.key === 'Enter') first.click();
    else first.focus();
  }
});
document.addEventListener('keydown', event => {
  if (event.key === '/' && !dialog.open && !event.ctrlKey && !event.altKey && !event.metaKey &&
      !(event.target instanceof Element && event.target.matches('input, textarea, [contenteditable]'))) {
    event.preventDefault();
    openSearch();
  }
});
