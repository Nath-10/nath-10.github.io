{
  const $ = id => document.getElementById(id);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Hero illustration: buildings as [x, width, height]
  const base = 356;
  const city = [[40,70,90],[118,54,130],[180,90,74],[290,60,150],[358,84,100],[470,56,186],[534,78,112],[640,64,142],[716,92,84],[830,60,206],[898,74,126],[990,88,92],[1090,58,164],[1156,80,108],[1250,62,140],[1320,88,82]];
  $('city').innerHTML = city.map(([x, w, h]) => {
    let panes = '';
    for (let y = base - h + 14; y < base - 14; y += 20)
      for (let c = x + 9; c < x + w * .68 - 8; c += 15) panes += `<path d="M${c} ${y}h8v10h-8z"/>`;
    return `<path fill="var(--wall)" d="M${x} ${base - h}h${w}v${h}h-${w}z"/><path fill="var(--shade)" d="M${x + w * .7} ${base - h}h${w * .3}v${h}h-${w * .3}z"/><g fill="var(--pane)">${panes}</g>`;
  }).join('');

  $('wheels').innerHTML = [58, 216].map(x => `<circle cx="${x}" cy="128" r="21" fill="#1a2233"/><circle cx="${x}" cy="128" r="11" fill="#c8d1dc"/><circle cx="${x}" cy="128" r="4" fill="#5a6678"/>`).join('');

  const petals = Array.from({ length: 8 }, (_, i) => `<ellipse cy="-9" rx="4.6" ry="9" transform="rotate(${i * 45})"/>`).join('');
  $('daisies').innerHTML = Array.from({ length: 34 }, (_, i) => {
    const x = 18 + i * 43 + (i * 17) % 23, y = 428 + (i * 29) % 26, s = .8 + (i * 7 % 5) / 8;
    return `<path d="M${x} ${y}q4 20 0 50" stroke="#1d5a38" stroke-width="3" fill="none"/><g transform="translate(${x} ${y}) scale(${s})" fill="#ffc400">${petals}<circle r="5" fill="#b8640a"/></g>`;
  }).join('');

  // Message route
  const stops = [...$('stops').children];
  let timer;
  $('send').addEventListener('click', () => {
    clearInterval(timer);
    let i = 0;
    const show = n => stops.forEach((s, k) => s.classList.toggle('on', k === n));
    show(0);
    timer = setInterval(() => { show(++i); if (i >= stops.length) clearInterval(timer); }, reduced ? 1600 : 1000);
  });

  // Dashboard sketch
  const videos = [
    ['React hooks in ten minutes', '#1459c7', '#ffd23f'],
    ['Build an Express API', '#2f7d4c', '#fff6e2'],
    ['MySQL joins explained', '#d8322c', '#ffd9b0'],
    ['CSS grid from scratch', '#ffd23f', '#1459c7']
  ];
  const draw = () => {
    const q = $('q').value.trim().toLowerCase();
    const found = videos.filter(v => v[0].toLowerCase().includes(q));
    $('vids').innerHTML = found.map(([t, a, b]) => `<div><svg viewBox="0 0 160 90" aria-hidden="true"><path fill="${a}" d="M0 0h160v90H0z"/><circle cx="126" cy="76" r="46" fill="${b}" opacity=".35"/><circle cx="80" cy="45" r="19" fill="${b}"/><path fill="${a}" d="M74 35v20l17-10z"/></svg><p>${t}</p></div>`).join('')
      || '<p class="none">No videos match your search.</p>';
  };
  $('q').addEventListener('input', draw);
  $('theme').addEventListener('click', () => {
    const dark = $('demo').classList.toggle('dark');
    $('theme').textContent = dark ? 'Light' : 'Dark';
    $('theme').setAttribute('aria-pressed', dark);
  });
  draw();
}
