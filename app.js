// Barbearia Imperial: conteúdo editável e comportamento do site.
// Troque os valores de exemplo aqui (preço, duração, nomes) e pelo HTML fica igual.

const WHATS_NUMERO = '5500000000000'; // número de exemplo: troque pelo WhatsApp real (DDI+DDD+número)

const SERVICOS = [
  { nome: 'Corte masculino', desc: 'Corte com consulta, lavagem e finalização.', duracao: '45 min', preco: 50 },
  { nome: 'Barba', desc: 'Desenho, toalha quente e acabamento na navalha.', duracao: '30 min', preco: 35 },
  { nome: 'Combo corte + barba', desc: 'Corte e barba no mesmo horário, com desconto.', duracao: '1h15', preco: 80 },
  { nome: 'Sobrancelha', desc: 'Alinhamento com navalha ou pinça.', duracao: '15 min', preco: 15 },
  { nome: 'Pigmentação', desc: 'Preenche falhas de barba e cabelo com efeito natural.', duracao: '40 min', preco: 60 },
  { nome: 'Tratamento capilar', desc: 'Hidratação e massagem para couro cabeludo e fios.', duracao: '45 min', preco: 70 },
  { nome: 'Corte infantil', desc: 'Para meninos até 12 anos, com calma e paciência.', duracao: '30 min', preco: 40 },
];

// Equipe: foto gerada por IA e nomes de exemplo. Troque pelos barbeiros reais.
const BARBEIROS = [
  { nome: 'Rafael Souza (exemplo)', especialidade: 'Degradê e barba', foto: 'out/web/barbeiro-01.jpg' },
  { nome: 'Bruno Lima (exemplo)', especialidade: 'Clássicos e navalha', foto: 'out/web/barbeiro-02.jpg' },
  { nome: 'Thiago Alves (exemplo)', especialidade: 'Cortes modernos e textura', foto: 'out/web/barbeiro-03.jpg' },
];

const CORTES = [
  ['Social', 'classico', 'Corte curto e penteado para o dia a dia e para o trabalho.'],
  ['Degradê (fade) baixo', 'moderno', 'Degradê que começa baixo, perto da nuca e das orelhas.'],
  ['Degradê alto', 'moderno', 'Degradê que sobe bem acima da orelha, com contraste forte.'],
  ['Degradê navalhado', 'barba', 'Degradê com acabamento na navalha e barba alinhada.'],
  ['Undercut', 'moderno', 'Laterais curtas e topo mais longo, penteado para trás.'],
  ['Pompadour', 'classico', 'Volume no topo penteado para trás, estilo marcante.'],
  ['Quiff', 'moderno', 'Topo alto e leve, com frente levantada e textura.'],
  ['Side part', 'classico', 'Risca lateral definida, elegante e fácil de usar.'],
  ['Crew cut', 'classico', 'Topo curto e uniforme, prático e atemporal.'],
  ['Buzz cut', 'moderno', 'Máquina em todo o cabeça, visual limpo e direto.'],
  ['Textured crop', 'barba', 'Topo curto com textura e franja leve, combina com barba curta.'],
  ['French crop', 'barba', 'Franja curta e reta na frente, com laterais bem feitas.'],
  ['Mullet moderno', 'moderno', 'Comprimento atrás e laterais curtas, versão atual do clássico.'],
  ['Corte com risquinho', 'moderno', 'Risco desenhado de um lado, feito com precisão.'],
  ['Corte com desenho na lateral', 'moderno', 'Desenho gravado na lateral, sob pedido e com consulta.'],
  ['Man bun', 'moderno', 'Cabelo longo preso em coque no alto da cabeça.'],
  ['Cabelo longo com camadas', 'moderno', 'Fios longos com camadas para movimento e leveza.'],
  ['Corte afro com degradê', 'barba', 'Volume natural com degradê nas laterais e na nuca.'],
  ['Corte infantil clássico', 'infantil', 'Corte tradicional para crianças, simples e confortável.'],
  ['Corte infantil com degradê', 'infantil', 'Degradê suave para a criançada que quer estilo.'],
];

// Galeria do ambiente: 10 espaços. O primeiro usa a foto do salão; os outros são espaços para fotos reais.
const GALERIA = [
  { legenda: 'Salão principal', src: 'out/web/hero-barbearia.jpg' },
  { legenda: 'Cadeira 1 · ambiente', src: 'out/web/galeria-02.jpg' },
  { legenda: 'Barbeiro em atendimento', src: 'out/web/galeria-03.jpg' },
  { legenda: 'Detalhe da navalha', src: 'out/web/galeria-04.jpg' },
  { legenda: 'Trabalho finalizado', src: 'out/web/galeria-05.jpg' },
  { legenda: 'Recepção', src: 'out/web/galeria-06.jpg' },
  { legenda: 'Espelho e bancada', src: 'out/web/galeria-07.jpg' },
  { legenda: 'Equipe no salão', src: 'out/web/galeria-08.jpg' },
  { legenda: 'Produtos da casa', src: 'out/web/galeria-09.jpg' },
  { legenda: 'Detalhe do acabamento', src: 'out/web/galeria-10.jpg' },
];

const HORARIOS = [];
for (let h = 9; h <= 18; h++) {
  HORARIOS.push(`${String(h).padStart(2, '0')}:00`);
  if (h < 19) HORARIOS.push(`${String(h).padStart(2, '0')}:30`);
}

const $ = (sel, raiz = document) => raiz.querySelector(sel);
const reais = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

// ===== Menu do celular =====
const botaoMenu = $('.menu-btn');
const menu = $('#menu');
botaoMenu.addEventListener('click', () => {
  const aberto = menu.classList.toggle('aberto');
  botaoMenu.setAttribute('aria-expanded', String(aberto));
});
menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
  menu.classList.remove('aberto');
  botaoMenu.setAttribute('aria-expanded', 'false');
}));

// ===== Serviços =====
const listaServicos = $('#lista-servicos');
SERVICOS.forEach((s) => {
  const art = document.createElement('article');
  art.className = 'servico';
  art.innerHTML = `<h3></h3><p></p><div class="linha"><span class="duracao"></span><span class="preco"></span></div>`;
  art.querySelector('h3').textContent = s.nome;
  art.querySelector('p').textContent = s.desc;
  art.querySelector('.duracao').textContent = `Duração: ${s.duracao} (exemplo)`;
  art.querySelector('.preco').textContent = `${reais(s.preco)} (exemplo)`;
  listaServicos.appendChild(art);
});

// ===== Galeria de cortes com filtro =====
const listaCortes = $('#lista-cortes');
const NOMES_CAT = { classico: 'Clássico', moderno: 'Moderno', barba: 'Barba', infantil: 'Infantil' };
CORTES.forEach(([nome, cat, desc], i) => {
  const card = document.createElement('article');
  card.className = 'corte';
  card.dataset.cat = cat;
  // Cortes 10 e 15 ainda sem foto: ficam com o espaço para a foto real.
  // Só cortes com arquivo na pasta do site têm foto; os demais ficam com o espaço para a foto real.
  const FOTOS_CORTES = {
    12: 'out/web/corte-12.jpg',
    13: 'out/web/corte-13.jpg',
    14: 'out/web/corte-14.jpg',
    16: 'out/web/corte-16.jpg',
    17: 'out/web/corte-17.jpg',
    18: 'out/web/corte-18.jpg',
    19: 'out/web/corte-19.jpg',
    20: 'out/web/corte-20.jpg',
  };
  const arquivoFoto = FOTOS_CORTES[i + 1];
  const foto = !arquivoFoto
    ? `<div class="foto-espaco">Foto do corte ${i + 1}</div>`
    : `<img src="${arquivoFoto}" alt="Exemplo de corte: ${nome}" loading="lazy" width="600" height="750">`;
  card.innerHTML = `${foto}<div class="txt"><span class="tag"></span><h3></h3><p></p></div>`;
  card.querySelector('.tag').textContent = NOMES_CAT[cat];
  card.querySelector('h3').textContent = nome;
  card.querySelector('p').textContent = desc;
  listaCortes.appendChild(card);
});
$('#filtros-cortes').addEventListener('click', (e) => {
  const botao = e.target.closest('.chip');
  if (!botao) return;
  const cat = botao.dataset.cat;
  document.querySelectorAll('#filtros-cortes .chip').forEach((b) => {
    const on = b === botao;
    b.classList.toggle('ativo', on);
    b.setAttribute('aria-pressed', String(on));
  });
  listaCortes.querySelectorAll('.corte').forEach((c) => {
    c.hidden = cat !== 'todos' && c.dataset.cat !== cat;
  });
});

// ===== Galeria da barbearia + visualização ampliada =====
const listaGaleria = $('#lista-galeria');
const caixa = document.createElement('div');
caixa.className = 'lightbox';
caixa.hidden = true;
caixa.innerHTML = `<button class="fechar" aria-label="Fechar">×</button><div class="lightbox-corpo"></div>`;
document.body.appendChild(caixa);
const corpoCaixa = $('.lightbox-corpo', caixa);

function abrirFoto(item) {
  corpoCaixa.innerHTML = '';
  if (item.src) {
    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.legenda;
    corpoCaixa.appendChild(img);
  } else {
    const vazio = document.createElement('div');
    vazio.className = 'foto-espaco';
    vazio.textContent = 'Espaço para foto real';
    corpoCaixa.appendChild(vazio);
  }
  const p = document.createElement('p');
  p.textContent = item.legenda;
  corpoCaixa.appendChild(p);
  caixa.hidden = false;
  $('.fechar', caixa).focus();
}
function fecharFoto() { caixa.hidden = true; }

GALERIA.forEach((item) => {
  const b = document.createElement('button');
  b.className = 'item-galeria';
  b.setAttribute('aria-label', `Ampliar: ${item.legenda}`);
  if (item.src) {
    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.legenda;
    img.loading = 'lazy';
    b.appendChild(img);
  } else {
    const vazio = document.createElement('div');
    vazio.className = 'foto-espaco';
    vazio.textContent = item.legenda;
    b.appendChild(vazio);
  }
  b.addEventListener('click', () => abrirFoto(item));
  listaGaleria.appendChild(b);
});
$('.fechar', caixa).addEventListener('click', fecharFoto);
caixa.addEventListener('click', (e) => { if (e.target === caixa) fecharFoto(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') fecharFoto(); });

// ===== Equipe =====
const listaEquipe = $('#lista-equipe');
BARBEIROS.forEach((b) => {
  const art = document.createElement('article');
  art.className = 'barbeiro';
  art.innerHTML = `<img class="foto-barbeiro" src="${b.foto}" alt="Foto de exemplo: ${b.nome}" loading="lazy" width="1024" height="1536"><div class="corpo"><h3></h3><p class="esp"></p><button class="btn btn-ouro" type="button">Agendar com este barbeiro</button></div>`;
  art.querySelector('h3').textContent = b.nome;
  art.querySelector('.esp').textContent = b.especialidade;
  art.querySelector('button').addEventListener('click', () => {
    $('#campo-barbeiro').value = b.nome;
    $('#agendar').scrollIntoView({ behavior: 'smooth' });
  });
  listaEquipe.appendChild(art);
});

// ===== Agendamento =====
const form = $('#form-agenda');
const campoServico = $('#campo-servico');
const campoBarbeiro = $('#campo-barbeiro');
const campoData = $('#campo-data');
const campoHorario = $('#campo-horario');

function preencherOpcoes(select, itens, primeiro) {
  select.innerHTML = '';
  const vazio = document.createElement('option');
  vazio.value = '';
  vazio.textContent = primeiro;
  select.appendChild(vazio);
  itens.forEach((t) => {
    const o = document.createElement('option');
    o.value = t;
    o.textContent = t;
    select.appendChild(o);
  });
}
preencherOpcoes(campoServico, SERVICOS.map((s) => `${s.nome} · ${s.duracao} · ${reais(s.preco)}`), 'Escolha o serviço');
preencherOpcoes(campoBarbeiro, ['Qualquer barbeiro disponível', ...BARBEIROS.map((b) => b.nome)], 'Escolha o barbeiro');
preencherOpcoes(campoHorario, HORARIOS, 'Escolha o horário');
campoServico.options[0].textContent = 'Escolha o serviço';

// Serviço no campo: guarda só o nome (sem duração e preço) para o registro.
campoServico.addEventListener('change', () => {
  const s = SERVICOS.find((x) => campoServico.value.startsWith(x.nome));
  campoServico.dataset.nome = s ? s.nome : '';
});

const hoje = new Date();
campoData.min = new Date(hoje.getTime() - hoje.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

const btnAgenda = $('#btn-agenda');
const erroAgenda = $('#erro-agenda');

function dataExtensa(iso) {
  const [a, m, d] = iso.split('-');
  return `${d}/${m}/${a}`;
}

function mostrarConfirmacao(d) {
  const servico = campoServico.dataset.nome || campoServico.value.split(' · ')[0];
  const quando = `${dataExtensa(d.data)} às ${d.horario}`;
  $('#conf-nome').textContent = d.nome.split(' ')[0];
  $('#conf-servico').textContent = servico;
  $('#conf-barbeiro').textContent = d.barbeiro;
  $('#conf-quando').textContent = quando;
  const msg = `Olá, ${d.nome}! Recebemos seu pedido de agendamento na Barbearia Imperial.\n\nServiço: ${servico}\nBarbeiro: ${d.barbeiro}\nData e horário: ${quando}\n\nVamos confirmar pelo WhatsApp. Se precisar mudar, avise com antecedência.`;
  $('#conf-msg').textContent = msg;
  const link = `https://wa.me/${WHATS_NUMERO}?text=${encodeURIComponent(msg)}`;
  $('#conf-wa').href = link;
  form.hidden = true;
  $('#confirmacao').hidden = false;
  $('#confirmacao').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

$('#conf-copiar').addEventListener('click', async (e) => {
  try {
    await navigator.clipboard.writeText($('#conf-msg').textContent);
    e.currentTarget.textContent = 'Mensagem copiada';
  } catch {
    e.currentTarget.textContent = 'Não consegui copiar; selecione o texto';
  }
});
$('#conf-novo').addEventListener('click', () => {
  $('#confirmacao').hidden = true;
  form.hidden = false;
  form.reset();
  erroAgenda.hidden = true;
  campoServico.dataset.nome = '';
  $('#agendar').scrollIntoView({ behavior: 'smooth' });
});

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  erroAgenda.hidden = true;
  if (!form.reportValidity()) return;
  const dados = Object.fromEntries(new FormData(form));
  dados.servico = campoServico.dataset.nome || dados.servico.split(' · ')[0];
  btnAgenda.disabled = true;
  btnAgenda.textContent = 'Enviando…';
  let salvo = false;
  try {
    const { BasanSite } = await import('/_api/basan.js');
    await BasanSite.submit('agendamento', dados);
    salvo = true;
  } catch (err) {
    $('#conf-aviso').textContent = `Não consegui salvar o pedido agora (${err.message || 'erro de conexão'}). Envie a mensagem abaixo pelo WhatsApp para confirmar.`;
    $('#conf-aviso').hidden = false;
  } finally {
    btnAgenda.disabled = false;
    btnAgenda.textContent = 'Confirmar agendamento';
  }
  mostrarConfirmacao(dados);
  if (!salvo) $('#conf-aviso').hidden = false;
  else $('#conf-aviso').hidden = true;
});
