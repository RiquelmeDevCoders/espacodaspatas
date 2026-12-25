{
// ===== Edite aqui: número do WhatsApp, serviços e horário =====
const ZAP = '5581989797460';
const SERVICOS = ['Banho', 'Tosa', 'Tosa higiênica', 'Hidratação', 'Corte de unhas', 'Higiene bucal', 'Limpeza de ouvidos', 'Pacote Diamante', 'Pacote Ouro', 'Pacote Prata'];
const ABRE = 8, FECHA = 17, DIAS_ABERTOS = [2, 3, 4, 5, 6]; // 0 = domingo
const FERIADOS = ['25/12', '01/01']; // dias em que o salão não abre
const FOTOS = [
  ['linguinha', 'Linguinha de fora', 'Pronto pro Natal', 'DhWPSeeiP7A', 'Cachorro peludo com a língua de fora'],
  ['shih-tzu', 'Laço de Papai Noel', 'Banho e tosa', 'DhF0eTfi5JT', 'Shih-tzu com laço de Papai Noel'],
  ['luna', 'Luna', 'Banho com lacinho', 'DhDnJVeCvC9', 'Luna, spitz branca, sorrindo'],
  ['tosa-casaco', 'Tosa casaco', 'Tosado e tranquilo', 'DhQwCugCqrl', 'Cachorro branco apoiando o rosto na mão do tosador'],
  ['branquinho', 'Sorriso aberto', 'Depois da tosa', 'DhQwH80i0f-', 'Cachorro branco sorrindo na mesa de tosa'],
  ['laco-vermelho', 'Fofura de laço', 'Banho e tosa', 'DhNYzkexE09', 'Cachorro branco e caramelo com laço vermelho'],
  ['tosa-verao', 'Tosa verão', 'Com bandana e tudo', 'DhDnbsBiEQB', 'Cachorro caramelo com bandana'],
];
// Contagem de cliques (Supabase da Krow). A chave é pública: só consegue somar, não ler.
const CONTA = { site: 'espaco-das-patas', url: 'https://tsysustoykoudcijjdgd.supabase.co/rest/v1/rpc/registrar_site', chave: 'sb_publishable_VPpQX6xpudNz8G8DfQ_a_w_WVq4W4vJ' };
// ===============================================================

const $ = id => document.getElementById(id);
const NOMES = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
// hora de Recife, mesmo que o aparelho esteja em outro fuso
const agora = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Recife' }));
const dm = d => `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`;
const somar = n => { const d = new Date(agora); d.setDate(d.getDate() + n); return d; };
const atende = d => DIAS_ABERTOS.includes(d.getDay()) && !FERIADOS.includes(dm(d));
const hoje = agora.getDay(), hora = agora.getHours();

// aberto agora?
const aberto = atende(agora) && hora >= ABRE && hora < FECHA;
if (aberto) { $('aberto').textContent = `Aberto agora, até as ${FECHA}h`; $('aberto').classList.add('sim'); }
else {
  let n = hora < ABRE ? 0 : 1;
  while (!atende(somar(n))) n++;
  const quando = n === 0 ? 'hoje' : n === 1 ? 'amanhã' : NOMES[(hoje + n) % 7];
  $('aberto').textContent = `Fechado agora. Abre ${quando} às ${ABRE}h`;
}
document.querySelector(`#horas [data-d="${hoje}"]`).classList.add('hoje');

// opções do formulário
$('servs').innerHTML = SERVICOS.map((s, i) => `<label><input type="checkbox" id="s-${i}" name="serv" value="${s}"><span>${s}</span></label>`).join('');
const dias = [];
for (let i = hora >= FECHA - 1 ? 1 : 0; dias.length < 5; i++) {
  const d = somar(i);
  if (atende(d)) dias.push(`${NOMES[d.getDay()]}, ${dm(d)}`);
}
$('dias').innerHTML = dias.map((d, i) => `<label><input type="radio" id="d-${i}" name="dia" value="${d}"><span>${d[0].toUpperCase() + d.slice(1)}</span></label>`).join('');

// mensagem do WhatsApp
const form = $('form');
function montar() {
  const f = new FormData(form), nome = (f.get('nome') || '').trim(), porte = f.get('porte'), servs = f.getAll('serv');
  const linhas = ['Oi! Quero agendar um horário no Espaço das Patas.'];
  if (nome || porte || f.get('especie') === 'gato') linhas.push(`Pet: ${nome ? nome + ', ' : ''}${f.get('especie')}${porte ? ` de porte ${porte}` : ''}`);
  if (servs.length) linhas.push(`Serviço: ${servs.join(', ')}`);
  const quando = [f.get('dia'), f.get('turno')].filter(Boolean).join(', ');
  if (quando) linhas.push(`Melhor horário: ${quando}`);
  const msg = linhas.join('\n');
  $('mensagem').textContent = msg;
  $('enviar').href = `https://wa.me/${ZAP}?text=${encodeURIComponent(msg)}`;
}
form.addEventListener('input', montar);
form.addEventListener('submit', e => { e.preventDefault(); $('enviar').click(); });
montar();

// botões de serviço e pacote já marcam a opção
document.querySelectorAll('[data-servico]').forEach(a => a.addEventListener('click', () => {
  const s = a.dataset.servico, pacote = s.startsWith('Pacote');
  form.querySelectorAll('[name=serv]').forEach(c => { if (c.value === s) c.checked = true; else if (pacote) c.checked = false; });
  montar();
}));

// galeria
const trilho = $('trilho');
trilho.innerHTML = FOTOS.map(([f, t, s, r, alt]) => `<a href="https://www.instagram.com/reel/${r}/" target="_blank" rel="noopener"><img src="assets/fotos/${f}.webp" alt="${alt}" width="556" height="800" loading="lazy">${t}<small>${s}</small></a>`).join('');
const andar = n => trilho.scrollBy({ left: n * 290, behavior: 'smooth' });
$('ant').onclick = () => andar(-1);
$('prox').onclick = () => andar(1);
trilho.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); andar(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); andar(-1); } });

// copiar endereço
$('copiar').onclick = async e => {
  const b = e.currentTarget, end = 'Rua Dr. Ulisses Guimarães, 230, Cohab, Recife - PE, 51345-370';
  try { await navigator.clipboard.writeText(end); b.textContent = 'Endereço copiado'; } catch { b.textContent = end; }
};

// botão fixo no celular: aparece depois do topo e some no formulário
const visiveis = new Set();
const olho = new IntersectionObserver(es => {
  es.forEach(e => e.isIntersecting ? visiveis.add(e.target) : visiveis.delete(e.target));
  $('fixo').classList.toggle('ver', !visiveis.size);
});
[$('inicio'), $('agendar')].forEach(x => olho.observe(x));

// ---------- contagem anônima de cliques ----------
const simples = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 30);
function contar(acao, detalhe) {
  // testes, prévias da Vercel e robôs não entram na conta
  if (/^(localhost|127\.)|claude|-projects\.vercel\.app$/.test(location.hostname)) return;
  if (navigator.webdriver || /headless|bot|crawl|spider|vercel|lighthouse/i.test(navigator.userAgent)) return;
  fetch(CONTA.url, { method: 'POST', keepalive: true, headers: { apikey: CONTA.chave, 'Content-Type': 'application/json' },
    body: JSON.stringify({ p_site: CONTA.site, p_acao: acao, p_detalhe: detalhe || null }) }).catch(() => {});
}
// uma visita por aba
let jaContou = false;
try { jaContou = sessionStorage.getItem('visita'); sessionStorage.setItem('visita', '1'); } catch {}
if (!jaContou) contar('visita');

document.addEventListener('click', e => {
  const a = e.target.closest('a[href]');
  if (!a) return;
  const h = a.href;
  if (a.id === 'enviar') {
    contar('agendar', 'formulario');
    new FormData(form).getAll('serv').forEach(s => contar('servico', simples(s)));
  } else if (h.includes('wa.me/')) contar('agendar', 'rodape');
  else if (h.includes('krowmobile.shop')) contar('krow', 'achados-pet');
  else if (h.includes('instagram.com/krowmobile_')) contar('krow', 'instagram');
  else if (h.includes('instagram.com/reel/')) contar('instagram', 'reel');
  else if (h.includes('instagram.com/espaco_das_patas')) contar('instagram', 'perfil');
  else if (h.includes('maps.google')) contar('mapa');
  else if (h.startsWith('tel:')) contar('telefone');
  else if ((a.dataset.servico || '').startsWith('Pacote')) contar('pacote', simples(a.dataset.servico.slice(7)));
});
}
