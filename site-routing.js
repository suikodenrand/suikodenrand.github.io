const route = document.currentScript.dataset.page;
if (route === 'guide') {
  const fragment = new URL(location.href).hash.slice(1);
  const item = fragment ? document.getElementById(fragment) : null;
  const target = item?.querySelector('[data-destination]') || (!fragment && document.querySelector('.guide-default'));
  if (target) location.replace(target.href);
} else if (route === 'home') {
  const url = new URL(location.href);
  const presetKeys = ['game', 'seed', 'mode', 'companions', 'tir', 'hero', 'start', 'weapon', 'equipment'];
  if (presetKeys.some(key => url.searchParams.has(key))) {
    const target = new URL('presets.html', url);
    target.search = url.search;
    target.hash = 'generate';
    location.replace(target);
  }
}
