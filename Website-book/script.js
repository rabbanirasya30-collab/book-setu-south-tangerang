const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const fmt = n => n.toLocaleString('en-US');

function chart(id, data, label) {
  const max = Math.max(...data.map(d => d[1]));
  $(id).innerHTML = data.map(([name, v]) =>
    `<div class="row"><span>${name}</span><i style="--w:${v / max * 100}%"></i><span>${label(v)}</span></div>`).join('');
}
chart('#rw', [['01 Sarimulya',2457],['02 Puri Serpong 1',2389],['03 Muncul',927],['04 Setu',5167],['05 Cadasmapar',870],['06 Puspiptek',3271],['07 De Lantinos',441]], fmt);
chart('#age', [['0–5',1318],['6–10',1067],['11–20',2109],['21–30',2303],['31–40',2621],['41–50',2003],['51–60',1386],['61–70',896],['71–80',194],['Over 80',38]], v => (v / 13935 * 100).toFixed(1) + '%');

const seen = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('seen'); seen.unobserve(e.target); }
}), { threshold: 0.1 });
$$('section:not(.hero) h2, article, .split').forEach(el => { el.classList.add('reveal'); seen.observe(el); });

const nav = $('nav'), menu = $('#menu'), sections = $$('main section');
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  $('#progress').style.width = (max ? scrollY / max * 100 : 0) + '%';
  $('#top').classList.toggle('show', scrollY > 600);
  const current = sections.filter(s => s.getBoundingClientRect().top <= innerHeight * 0.4).pop();
  $$('nav a').forEach(a => a.classList.toggle('on', current && a.hash === '#' + current.id));
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.onclick = () => setMenu(!nav.classList.contains('open'));
$$('nav a').forEach(a => a.onclick = () => setMenu(false));
$('#top').onclick = () => scrollTo({ top: 0 });

const present = $('#present'), root = document.documentElement;
if (!root.requestFullscreen) present.hidden = true;
present.onclick = () => document.fullscreenElement ? document.exitFullscreen() : root.requestFullscreen();
document.onfullscreenchange = () => present.textContent = document.fullscreenElement ? 'Exit' : 'Present';

// Arrow keys move between sections while presenting
addEventListener('keydown', e => {
  if (!document.fullscreenElement || !['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
  const tops = sections.map(s => s.getBoundingClientRect().top);
  const i = e.key === 'ArrowRight'
    ? tops.findIndex(t => t > 100)
    : tops.map(t => t < -20).lastIndexOf(true);
  if (i >= 0) sections[i].scrollIntoView();
});

const openMap = () => $('#box').showModal();
$('.zoom').onclick = openMap;
$('.zoom').onkeydown = e => { if (e.key === 'Enter') openMap(); };
