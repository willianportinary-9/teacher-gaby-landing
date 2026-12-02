import './styles.css';
import { conteudo } from './conteudo.js';

const botaoMenu = document.querySelector('[aria-controls="menu-principal"]');
const menu = document.querySelector('#menu-principal');

function fecharMenu() {
  botaoMenu.setAttribute('aria-expanded', 'false');
  menu.classList.add('hidden');
}

botaoMenu.addEventListener('click', () => {
  const menuAberto = botaoMenu.getAttribute('aria-expanded') === 'true';
  botaoMenu.setAttribute('aria-expanded', String(!menuAberto));
  menu.classList.toggle('hidden', menuAberto);
});

for (const link of menu.querySelectorAll('a')) {
  link.addEventListener('click', fecharMenu);
}

document.addEventListener('keydown', (evento) => {
  if (evento.key === 'Escape' && botaoMenu.getAttribute('aria-expanded') === 'true') {
    fecharMenu();
    botaoMenu.focus();
  }
});


// Contatos e planos
const numeroWhatsApp = conteudo.links.whatsapp.replace(/\D/g, '');

function linkSeguro(endereco) {
  try {
    const url = new URL(endereco);
    return url.protocol === 'https:' ? url : null;
  } catch {
    return null;
  }
}

function criarLinkWhatsApp(mensagem) {
  if (!/^[1-9]\d{9,14}$/.test(numeroWhatsApp)) return null;

  const url = new URL('https://wa.me/' + numeroWhatsApp);
  url.searchParams.set('text', mensagem);
  return url;
}

function ativarLink(link, url, aviso) {
  if (!link || !url) return;
  link.href = url.href;
  link.hidden = false;
  link.classList.remove('hidden');
  if (aviso) {
    aviso.hidden = true;
    // A classe também esconde avisos que usam uma classe de display do Tailwind.
    aviso.classList.add('hidden');
  }
}

const redes = {
  youtube: linkSeguro(conteudo.links.youtube),
  instagram: linkSeguro(conteudo.links.instagram),
  maisLinks: linkSeguro(conteudo.links.maisLinks),
  whatsapp: criarLinkWhatsApp('Olá, Teacher Gaby! Gostaria de saber mais sobre as aulas.'),
};

for (const [rede, url] of Object.entries(redes)) {
  ativarLink(
    document.querySelector(`[data-link="${rede}"]`),
    url,
    document.querySelector(`[data-link-pendente="${rede}"]`),
  );
}

for (const cartao of document.querySelectorAll('[data-plano]')) {
  const plano = conteudo.planos[cartao.dataset.plano];
  if (!plano) continue;

  cartao.querySelector('[data-plano-nome]').textContent = plano.nome;
  cartao.querySelector('[data-plano-descricao]').textContent = plano.descricao;
  cartao.querySelector('[data-plano-valor]').textContent = plano.valor || 'Valor a definir';

  const link = cartao.querySelector('[data-plano-contato]');
  ativarLink(
    link,
    criarLinkWhatsApp(`Olá, Teacher Gaby! Gostaria de saber mais sobre este plano: ${plano.nome}.`),
    cartao.querySelector('[data-plano-contato-pendente]'),
  );
  if (link) link.setAttribute('aria-label', `Conversar sobre este plano: ${plano.nome}`);
}

for (const pergunta of document.querySelectorAll('[data-pergunta]')) {
  const resposta = conteudo.perguntas[pergunta.dataset.pergunta];
  if (resposta) pergunta.querySelector('[data-resposta]').textContent = resposta;
}

// Vídeos do YouTube
function identificarVideo(link) {
  const url = linkSeguro(link);
  if (!url) return null;

  const partes = url.pathname.split('/').filter(Boolean);
  let id;
  if (url.hostname === 'youtu.be') {
    [id] = partes;
  } else if (['youtube.com', 'www.youtube.com', 'm.youtube.com', 'www.youtube-nocookie.com'].includes(url.hostname)) {
    if (partes[0] === 'watch') id = url.searchParams.get('v');
    if (['embed', 'shorts', 'live'].includes(partes[0])) id = partes[1];
  }

  return typeof id === 'string' && /^[\w-]{11}$/.test(id) ? id : null;
}

function incorporarVideo(video) {
  const quadro = document.createElement('iframe');
  quadro.className = 'absolute inset-0 h-full w-full border-0';
  quadro.title = `YouTube: ${video.titulo}`;
  quadro.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  quadro.allowFullscreen = true;
  quadro.referrerPolicy = 'strict-origin-when-cross-origin';
  quadro.src = `https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&playsinline=1`;
  return quadro;
}

function criarCapa(video, aoAssistir) {
  const botao = document.createElement('button');
  botao.type = 'button';
  botao.className = 'absolute inset-0 flex w-full cursor-pointer items-center justify-center bg-marinho text-white focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white';
  botao.setAttribute('aria-label', `Reproduzir ${video.titulo}`);

  const imagem = document.createElement('img');
  imagem.src = `${import.meta.env.BASE_URL}imagens/estudo-abertura.jpg`;
  imagem.alt = '';
  imagem.className = 'absolute inset-0 h-full w-full object-cover opacity-75';
  imagem.loading = 'lazy';

  const circulo = document.createElement('span');
  circulo.className = 'relative grid size-16 place-items-center rounded-full bg-vermelho shadow-lg';
  circulo.setAttribute('aria-hidden', 'true');
  const icone = document.createElement('span');
  icone.className = 'icone-play';
  circulo.append(icone);
  botao.append(imagem, circulo);
  botao.addEventListener('click', aoAssistir);

  return botao;
}

function prepararVideos(player, videos) {
  const lista = document.querySelector('[data-video-list]');
  const titulo = document.querySelector('[data-video-titulo]');
  const origem = document.querySelector('[data-video-origem]');
  const botoes = [];

  function mostrarVideo(indice, reproduzir) {
    const video = videos[indice];
    for (const [posicao, botao] of botoes.entries()) {
      botao.setAttribute('aria-pressed', String(indice === posicao));
    }
    if (titulo) {
      titulo.textContent = video.titulo;
      titulo.hidden = false;
    }

    ativarLink(origem, new URL('https://www.youtube.com/watch?v=' + video.id));

    if (reproduzir) {
      const quadro = incorporarVideo(video);
      player.replaceChildren(quadro);
      quadro.focus();
      return;
    }

    player.replaceChildren(criarCapa(video, () => mostrarVideo(indice, true)));
  }

  if (videos.length > 1 && lista) {
    for (const [indice, video] of videos.entries()) {
      const item = document.createElement('li');
      const botao = document.createElement('button');
      botao.type = 'button';
      botao.className = 'w-full cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-3 text-left font-semibold hover:border-vermelho aria-pressed:border-marinho aria-pressed:bg-marinho aria-pressed:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marinho';
      botao.textContent = video.titulo;
      botao.addEventListener('click', () => mostrarVideo(indice, true));
      item.append(botao);
      lista.append(item);
      botoes.push(botao);
    }
    lista.hidden = false;
  }
  mostrarVideo(0, false);
}

const player = document.querySelector('[data-video-player]');
if (player) {
  const videos = conteudo.videos
    .map((video) => ({ ...video, id: identificarVideo(video.link) }))
    .filter((video) => video.id);
  if (videos.length) prepararVideos(player, videos);
}
