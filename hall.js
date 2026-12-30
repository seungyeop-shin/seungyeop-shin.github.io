const el = (tag, cls, ...kids) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  e.append(...kids);
  return e;
};
const memory = {
  get() { try { return localStorage.getItem('arcade.last'); } catch { return null; } },
  set(id) { try { localStorage.setItem('arcade.last', id); } catch { /* 저장 불가 */ } },
};

function cabinet(g) {
  const img = Object.assign(new Image(560, 420), { src: g.img, alt: '' });
  const panel = el('span', 'panel', el('i', 'stick'), el('i', 'key'), el('i', 'key'), el('i', 'key'));
  panel.setAttribute('aria-hidden', 'true');
  const a = el('a', 'cab',
    el('strong', 'marquee', g.name),
    el('span', 'crt', img),
    panel,
    el('span', 'front',
      el('span', 'desc', g.desc),
      el('span', 'tags', g.tags.join(' · ')),
      el('span', 'go', '시작')));
  a.href = g.url;
  a.style.setProperty('--body', g.color);
  a.addEventListener('click', () => memory.set(g.id));
  return a;
}

document.getElementById('hall').append(...ARCADE.map(({ genre, games }) => {
  const s = el('section', '', el('h2', '', genre), el('div', 'row', ...games.map(cabinet)));
  s.style.setProperty('--n', games.length);
  return s;
}));

const last = ARCADE.flatMap(x => x.games).find(g => g.id === memory.get());
if (last) {
  const p = document.getElementById('recent'), a = p.querySelector('a');
  a.href = last.url;
  a.textContent = `${last.name} 이어 하기`;
  p.hidden = false;
}
