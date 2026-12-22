// Navegação comum das palestras: setas, espaço, toque e botões.
// O número do slide fica no endereço (#3), então dá para compartilhar o link.
const palco = document.querySelector('.palco');
const slides = [...document.querySelectorAll('.slide')];
const contador = document.querySelector('nav output');
const BARRA = 40;
let atual = 0;

function mostrar(i) {
  atual = Math.max(0, Math.min(slides.length - 1, i));
  slides.forEach((s, n) => s.classList.toggle('atual', n === atual));
  // As imagens usam loading="lazy": adianta a do próximo slide.
  slides[atual + 1]?.querySelectorAll('img').forEach(img => { img.loading = 'eager'; });
  contador.textContent = `${atual + 1} / ${slides.length}`;
  history.replaceState(null, '', `#${atual + 1}`);
}

function ajustar() {
  const { offsetWidth: w, offsetHeight: h } = palco;
  const escala = Math.min(document.body.clientWidth / w, (document.body.clientHeight - BARRA) / h);
  palco.style.transform = `translateY(${-BARRA / 2}px) scale(${escala}) translate(-50%, -50%)`;
}

const doEndereco = () => mostrar((parseInt(location.hash.slice(1), 10) || 1) - 1);

addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const noBotao = e.target.closest('a, button');
  if (['ArrowRight', 'ArrowDown', 'PageDown'].includes(e.key) || (e.key === ' ' && !noBotao)) mostrar(atual + 1);
  else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) mostrar(atual - 1);
  else if (e.key === 'Home') mostrar(0);
  else if (e.key === 'End') mostrar(slides.length - 1);
  else return;
  e.preventDefault();
});

let toque;
addEventListener('touchstart', e => { toque = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
addEventListener('touchend', e => {
  if (toque == null) return;
  const dx = e.changedTouches[0].clientX - toque;
  if (Math.abs(dx) > 50) mostrar(atual + (dx < 0 ? 1 : -1));
}, { passive: true });

document.querySelector('.anterior').onclick = () => mostrar(atual - 1);
document.querySelector('.proximo').onclick = () => mostrar(atual + 1);
addEventListener('resize', ajustar);
addEventListener('hashchange', doEndereco);
ajustar();
doEndereco();
