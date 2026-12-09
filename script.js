/* ==========================================================
   COMPASSO · MATERIAIS PROMOCIONAIS
   Interações do site (index.html)

   Sumário
   01. Dados das profissões e ícones
   02. Criação das cartas
   03. Virar carta (clique, teclado e botão "Virar todas")
   04. Abas do caderno (celular)
   05. Navegação ativa, cabeçalho e ano do rodapé
   07. Janela "Indicar um cliente"
   06. Animação de entrada das seções (inclui o convite "Seja nosso próximo cliente")
   ========================================================== */

'use strict';

/* ----------------------------------------------------------
   01. Dados das profissões e ícones
   Para editar um texto, basta alterar as strings abaixo.
   Para trocar um ícone, edite o SVG correspondente em ICONES.
   ---------------------------------------------------------- */
const PROFISSOES = [
  {
    nome: 'Cadastro de Alunos',
    icone: 'alunos',
    dor: 'Dados e histórico de aulas espalhados na agenda',
    solucao: 'Cadastro de alunos com histórico de aulas',
  },
  {
    nome: 'Agenda de Aulas',
    icone: 'agenda',
    dor: 'Horários e remarcações combinados por mensagem',
    solucao: 'Calendário com remarcação e reposição de aulas',
  },
  {
    nome: 'Presença e Faltas',
    icone: 'presenca',
    dor: 'Faltas e cancelamentos anotados à mão',
    solucao: 'Status de cada aula: dada, falta ou cancelada',
  },
  {
    nome: 'Cobranças',
    icone: 'cobranca',
    dor: 'Pagamentos anotados na agenda, sem saber quem pagou',
    solucao: 'Cobranças com status e atraso calculado',
  },
  {
    nome: 'Painel do Mês',
    icone: 'painel',
    dor: 'Sem visão clara do que entrou e do que falta receber',
    solucao: 'Painel financeiro do mês, na palma da mão',
  },
  {
    nome: 'Divulgação',
    icone: 'divulgacao',
    dor: 'Instagram sem estratégia e sem página própria',
    solucao: 'Página pública com botão de WhatsApp e visitas',
  },
];

/* Ícones em linha (stroke), no mesmo traço da identidade visual */
const ICONES = {
  alunos: `
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="9" cy="8" r="3"/>
      <path d="M3.5 19.5c.4-3.1 2.6-5.1 5.5-5.1s5.1 2 5.5 5.1"/>
      <circle cx="17" cy="9" r="2.3"/>
      <path d="M16.2 14.3c2.6 0 4.2 1.7 4.5 4.4"/>
    </svg>`,

  agenda: `
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/>
      <path d="M3.5 10h17M8 3v4M16 3v4M8 14h2M14 14h2M8 17.2h2"/>
    </svg>`,

  presenca: `
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="8.5"/>
      <path d="M8.2 12.4l2.7 2.7 5-5.4"/>
    </svg>`,

  cobranca: `
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="2.5" y="6.5" width="19" height="11" rx="2.2"/>
      <circle cx="12" cy="12" r="2.6"/>
      <path d="M6 10v.01M18 14v.01"/>
    </svg>`,

  painel: `
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="5" y="12" width="3.2" height="8" rx="1"/>
      <rect x="10.4" y="8" width="3.2" height="12" rx="1"/>
      <rect x="15.8" y="4.5" width="3.2" height="15.5" rx="1"/>
    </svg>`,

  divulgacao: `
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M3.5 10.5v3.5h3.5l7 4.2V6.3L7 10.5H3.5Z"/>
      <path d="M7 14l1 5h2.6M17.4 9.4a3.8 3.8 0 0 1 0 5.2M19.8 7a7.4 7.4 0 0 1 0 10"/>
    </svg>`,
};

/* ----------------------------------------------------------
   02. Criação das cartas
   ---------------------------------------------------------- */
const baralho = document.getElementById('baralho');

/**
 * Monta o HTML de uma carta.
 * @param {object} profissao item do array PROFISSOES
 * @param {number} indice posição (0 a 5)
 * @returns {HTMLButtonElement}
 */
function criarCarta(profissao, indice) {
  const numero = String(indice + 1).padStart(2, '0');
  const carta = document.createElement('button');

  carta.type = 'button';
  carta.className = 'carta';
  carta.setAttribute('aria-pressed', 'false');
  carta.style.setProperty('--i', indice);

  carta.innerHTML = `
    <span class="carta-miolo">
      <span class="face frente">
        <img class="mini" src="logo.png" alt="" width="728" height="732" loading="lazy">
        <span class="numero" aria-hidden="true">${numero}</span>
        <span class="icone">${ICONES[profissao.icone] || ''}</span>
        <span class="nome">${profissao.nome}</span>
      </span>

      <span class="face verso">
        <span class="verso-topo">
          <img class="mini" src="logo.png" alt="" width="728" height="732" loading="lazy">
          <strong>${profissao.nome}</strong>
        </span>
        <span class="bloco">
          <span class="rotulo">Dor típica</span>
          <span class="texto">${profissao.dor}</span>
        </span>
        <span class="divisor" aria-hidden="true"></span>
        <span class="bloco">
          <span class="rotulo">Solução Compasso</span>
          <span class="texto">${profissao.solucao}</span>
        </span>
      </span>
    </span>
  `;

  return carta;
}

if (baralho) {
  const fragmento = document.createDocumentFragment();
  PROFISSOES.forEach((profissao, indice) => {
    fragmento.appendChild(criarCarta(profissao, indice));
  });
  baralho.appendChild(fragmento);
}

/* ----------------------------------------------------------
   03. Virar carta
   - Clique/toque: alterna o estado da carta.
   - Teclado: Enter e Espaço disparam o clique nativo do botão.
   - Mouse: o CSS também vira a carta no hover.
   ---------------------------------------------------------- */
const botaoTodas = document.getElementById('virar-todas');

/**
 * Vira (ou desvira) uma carta e mantém o estado acessível.
 * @param {HTMLElement} carta
 * @param {boolean} [forcar] estado desejado; se omitido, alterna
 */
function virarCarta(carta, forcar) {
  const deveVirar = typeof forcar === 'boolean'
    ? forcar
    : !carta.classList.contains('virada');

  carta.classList.toggle('virada', deveVirar);
  carta.setAttribute('aria-pressed', String(deveVirar));
}

/* Sincroniza o botão "Virar todas" com o estado real das cartas */
function sincronizarBotaoTodas() {
  if (!botaoTodas) return;

  const cartas = Array.from(document.querySelectorAll('.carta'));
  const todasViradas = cartas.length > 0 && cartas.every((c) => c.classList.contains('virada'));

  botaoTodas.setAttribute('aria-pressed', String(todasViradas));
  const rotulo = botaoTodas.querySelector('span');
  if (rotulo) rotulo.textContent = todasViradas ? 'Desvirar todas' : 'Virar todas';
}

if (baralho) {
  baralho.addEventListener('click', (evento) => {
    const carta = evento.target.closest('.carta');
    if (!carta) return;

    virarCarta(carta);
    sincronizarBotaoTodas();
  });
}

if (botaoTodas) {
  botaoTodas.addEventListener('click', () => {
    const virarTodas = botaoTodas.getAttribute('aria-pressed') !== 'true';

    document.querySelectorAll('.carta').forEach((carta) => {
      virarCarta(carta, virarTodas);
    });

    sincronizarBotaoTodas();
  });
}

/* ----------------------------------------------------------
   04. Abas do caderno (celular)
   No computador as duas páginas aparecem lado a lado e as
   abas ficam escondidas pelo CSS.
   ---------------------------------------------------------- */
const caderno = document.getElementById('caderno-vista');
const abas = Array.from(document.querySelectorAll('.aba'));

/**
 * Mostra a página escolhida ("antes" ou "depois").
 * @param {'antes'|'depois'} ver
 */
function mostrarPagina(ver) {
  if (!caderno || !ver) return;

  caderno.dataset.ver = ver;
  abas.forEach((aba) => {
    aba.setAttribute('aria-pressed', String(aba.dataset.ver === ver));
  });
}

abas.forEach((aba) => {
  aba.addEventListener('click', () => mostrarPagina(aba.dataset.ver));

  /* Setas do teclado também trocam de aba */
  aba.addEventListener('keydown', (evento) => {
    if (evento.key !== 'ArrowLeft' && evento.key !== 'ArrowRight') return;

    evento.preventDefault();
    const passo = evento.key === 'ArrowRight' ? 1 : -1;
    const indiceAtual = abas.indexOf(aba);
    const proxima = abas[(indiceAtual + passo + abas.length) % abas.length];

    proxima.focus();
    mostrarPagina(proxima.dataset.ver);
  });
});

/* ----------------------------------------------------------
   05. Navegação ativa, cabeçalho e ano do rodapé
   ---------------------------------------------------------- */
const topo = document.getElementById('topo');
const linksMenu = Array.from(document.querySelectorAll('.menu-link'));

/* Marca o link da seção visível no centro da tela */
if ('IntersectionObserver' in window && linksMenu.length) {
  const linksPorId = new Map();
  const secoes = [];

  linksMenu.forEach((link) => {
    const id = link.getAttribute('href').replace('#', '');
    const secao = document.getElementById(id);
    if (!secao) return;

    linksPorId.set(id, link);
    secoes.push(secao);
  });

  const observadorSecoes = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;

        const linkAtivo = linksPorId.get(entrada.target.id);
        if (!linkAtivo) return;

        linksMenu.forEach((link) => link.removeAttribute('aria-current'));
        linkAtivo.setAttribute('aria-current', 'true');
      });
    },
    { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
  );

  secoes.forEach((secao) => observadorSecoes.observe(secao));
}

/* Sombra no cabeçalho ao rolar a página */
function atualizarCabecalho() {
  if (!topo) return;
  topo.classList.toggle('rolado', window.scrollY > 10);
}

atualizarCabecalho();
window.addEventListener('scroll', atualizarCabecalho, { passive: true });

/* Ano atual no rodapé */
const ano = document.getElementById('ano');
if (ano) ano.textContent = String(new Date().getFullYear());

/* ----------------------------------------------------------
   06. Animação de entrada das seções
   Respeita a preferência "reduzir movimento" do sistema.
   ---------------------------------------------------------- */
const prefereMenosMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if ('IntersectionObserver' in window && !prefereMenosMovimento) {
  const alvos = document.querySelectorAll(
    '[data-reveal], .secao-topo, .caderno, .caderno-nota, .convite, .faixa-estrela, .faixa-frase, .faixa-assinatura'
  );

  const observadorEntrada = new IntersectionObserver(
    (entradas, observador) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;

        entrada.target.classList.add('visivel');
        observador.unobserve(entrada.target);
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
  );

  alvos.forEach((alvo) => {
    alvo.classList.add('revelar');
    observadorEntrada.observe(alvo);
  });
}

/* ----------------------------------------------------------
   07. Janela "Indicar um cliente"
   O e-mail de destino fica em data-email no <dialog> do index.html.
   - Com e-mail real: envia sem sair da página (serviço FormSubmit).
   - Com e-mail provisório ou se o envio falhar: abre o aplicativo
     de e-mail da pessoa com a mensagem já preenchida.
   - O campo "Profissão" sugere ocupações da CBO (arquivo ocupacoes.js, do próprio site).
   ---------------------------------------------------------- */
const modalIndicar = document.getElementById('modal-indicar');
const formIndicar = document.getElementById('form-indicar');

if (modalIndicar && formIndicar && typeof modalIndicar.showModal === 'function') {
  const campoInstagram = document.getElementById('ind-instagram');
  const campoProfissao = document.getElementById('ind-profissao');
  const botaoEnviar = document.getElementById('enviar-indicacao');
  const statusEl = document.getElementById('status-indicacao');
  let gatilho = null;

  const emailDestino = () => (modalIndicar.dataset.email || '').trim();
  const emailProvisorio = () => !emailDestino() || emailDestino().includes('seudominio');

  function mostrarStatus(texto, tipo, html) {
    statusEl.hidden = false;
    statusEl.dataset.tipo = tipo || 'ok';
    if (html) statusEl.innerHTML = texto; else statusEl.textContent = texto;
  }

  function limparErros() {
    [campoInstagram, campoProfissao].forEach((campo) => {
      campo.removeAttribute('aria-invalid');
      document.getElementById('erro-' + campo.name).hidden = true;
    });
    statusEl.hidden = true;
  }

  function abrirModal(origem) {
    gatilho = origem || null;
    formIndicar.reset();
    limparErros();
    botaoEnviar.disabled = false;
    document.body.classList.add('modal-aberto');
    fecharSugestoes();
    modalIndicar.showModal();
    if (campoInstagram) campoInstagram.focus();
    carregarOcupacoes();
  }

  /* ----------------------------------------------------------
     Sugestões de profissão
     - Lista local (as áreas do Compasso) aparece de imediato.
     - A Classificação Brasileira de Ocupações (CBO, ~2.400 ocupações
       oficiais) fica no arquivo ocupacoes.js, do próprio site: nada de
       servidor externo, funciona no GitHub Pages e abrindo o index.html.
     - O arquivo só é carregado quando a janela é aberta pela primeira vez.
     ---------------------------------------------------------- */
  const OCUPACOES_LOCAIS = [
    'Professor(a) de Educação Física',
    'Professor(a) de Reiki',
    'Professor(a) de Massagem',
    'Professor(a) de Yoga',
    'Professor(a) de Pilates',
    'Professor(a) de Música',
    'Professor(a) de Idiomas',
    'Professor(a) particular',
  ];
  const MAX_SUGESTOES = 8;

  const listaSugestoes = document.getElementById('sugestoes-profissao');
  const semAcento = (texto) => texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const locais = OCUPACOES_LOCAIS.map((nome) => ({ nome, chave: semAcento(nome), local: true }));

  let ocupacoesCBO = [];
  let cboCarregada = false;
  let cboCarregando = false;
  let sugestoesAtuais = [];
  let indiceSugestao = -1;

  function carregarOcupacoes() {
    if (!listaSugestoes || cboCarregada || cboCarregando) return;
    cboCarregando = true;

    const arquivo = document.createElement('script');
    arquivo.src = 'ocupacoes.js';
    arquivo.async = true;

    arquivo.onload = () => {
      ocupacoesCBO = (window.OCUPACOES_CBO || []).map((nome) => ({ nome, chave: semAcento(nome) }));
      cboCarregada = ocupacoesCBO.length > 0;
      cboCarregando = false;

      /* Se a pessoa já estiver digitando, atualiza a lista na hora */
      if (document.activeElement === campoProfissao) atualizarSugestoes();
    };
    /* Arquivo ausente: segue só com a lista local; o campo continua livre */
    arquivo.onerror = () => { cboCarregando = false; arquivo.remove(); };

    document.head.appendChild(arquivo);
  }

  function buscarSugestoes(consulta) {
    const q = semAcento(consulta.trim());
    if (q.length < 2) return locais.map((item) => item.nome);

    const achados = [];
    const vistos = new Set();
    [...locais, ...ocupacoesCBO].forEach((item) => {
      const posicao = item.chave.indexOf(q);
      if (posicao === -1 || vistos.has(item.chave)) return;

      vistos.add(item.chave);
      achados.push({
        nome: item.nome,
        posicao,
        tamanho: item.nome.length,
        local: Boolean(item.local),
      });
    });

    /* Áreas do Compasso primeiro; depois quem começa com o texto; depois os nomes mais curtos */
    achados.sort((a, b) => (Number(b.local) - Number(a.local))
      || (a.posicao - b.posicao)
      || (a.tamanho - b.tamanho));
    return achados.slice(0, MAX_SUGESTOES).map((item) => item.nome);
  }

  function destacarSugestao(indice) {
    if (!listaSugestoes) return;
    const itens = Array.from(listaSugestoes.children);
    indiceSugestao = indice;

    itens.forEach((item, posicao) => {
      item.setAttribute('aria-selected', String(posicao === indice));
      if (posicao === indice) item.scrollIntoView({ block: 'nearest' });
    });

    if (indice >= 0) campoProfissao.setAttribute('aria-activedescendant', itens[indice].id);
    else campoProfissao.removeAttribute('aria-activedescendant');
  }

  function fecharSugestoes() {
    if (!listaSugestoes || !campoProfissao) return;
    listaSugestoes.hidden = true;
    listaSugestoes.textContent = '';
    sugestoesAtuais = [];
    indiceSugestao = -1;
    campoProfissao.setAttribute('aria-expanded', 'false');
    campoProfissao.removeAttribute('aria-activedescendant');
  }

  function atualizarSugestoes() {
    if (!listaSugestoes || !campoProfissao) return;
    sugestoesAtuais = buscarSugestoes(campoProfissao.value);
    listaSugestoes.textContent = '';

    if (!sugestoesAtuais.length) {
      fecharSugestoes();
      return;
    }

    sugestoesAtuais.forEach((nome, posicao) => {
      const item = document.createElement('li');
      item.id = 'sugestao-' + posicao;
      item.setAttribute('role', 'option');
      item.setAttribute('aria-selected', 'false');
      item.textContent = nome;
      listaSugestoes.appendChild(item);
    });

    listaSugestoes.hidden = false;
    indiceSugestao = -1;
    campoProfissao.setAttribute('aria-expanded', 'true');
  }

  function escolherSugestao(nome) {
    if (!campoProfissao) return;
    campoProfissao.value = nome;
    campoProfissao.removeAttribute('aria-invalid');
    document.getElementById('erro-profissao').hidden = true;
    fecharSugestoes();
    campoProfissao.focus();
  }

  /* As sugestões são um extra: se o HTML não tiver a lista, o botão e o envio continuam funcionando */
  if (listaSugestoes && campoProfissao) {
    campoProfissao.addEventListener('focus', () => { carregarOcupacoes(); atualizarSugestoes(); });
    campoProfissao.addEventListener('input', atualizarSugestoes);
    campoProfissao.addEventListener('blur', fecharSugestoes);

    /* mousedown (e não click) para o campo não perder o foco antes da escolha */
    listaSugestoes.addEventListener('mousedown', (evento) => {
      evento.preventDefault();
      const item = evento.target.closest('li');
      if (item) escolherSugestao(item.textContent);
    });

    campoProfissao.addEventListener('keydown', (evento) => {
      const aberta = !listaSugestoes.hidden;

      if (evento.key === 'ArrowDown' || evento.key === 'ArrowUp') {
        if (!aberta) atualizarSugestoes();
        if (!sugestoesAtuais.length) return;

        evento.preventDefault();
        const passo = evento.key === 'ArrowDown' ? 1 : -1;
        destacarSugestao((indiceSugestao + passo + sugestoesAtuais.length) % sugestoesAtuais.length);
      } else if (evento.key === 'Enter' && aberta && indiceSugestao >= 0) {
        evento.preventDefault();
        escolherSugestao(sugestoesAtuais[indiceSugestao]);
      } else if (evento.key === 'Escape' && aberta) {
        /* Primeiro Esc fecha só a lista; o segundo fecha a janela */
        evento.preventDefault();
        evento.stopPropagation();
        fecharSugestoes();
      }
    });

    modalIndicar.addEventListener('cancel', (evento) => {
      if (!listaSugestoes.hidden) evento.preventDefault();
    });
  }

  /* Abre pelos botões com data-abrir-indicacao */
  document.querySelectorAll('[data-abrir-indicacao]').forEach((botao) => {
    botao.addEventListener('click', () => abrirModal(botao));
  });

  /* Fecha pelos botões, pelo fundo escurecido e pela tecla Esc (nativa) */
  modalIndicar.querySelectorAll('[data-fechar-indicacao]').forEach((botao) => {
    botao.addEventListener('click', () => modalIndicar.close());
  });
  modalIndicar.addEventListener('click', (evento) => {
    if (evento.target === modalIndicar) modalIndicar.close();
  });
  modalIndicar.addEventListener('close', () => {
    document.body.classList.remove('modal-aberto');
    if (gatilho) gatilho.focus();
  });

  /* Aceita @perfil, perfil ou link do Instagram; devolve só o usuário.
     O protocolo e o "www." são opcionais: quem cola "instagram.com/nome"
     também tem o perfil reconhecido (e não "instagram.com" como usuário). */
  function normalizarInstagram(valor) {
    const limpo = valor.trim()
      .replace(/^(?:https?:\/\/)?(?:www\.|m\.)?instagram\.com\/?/i, '')
      .replace(/^@/, '')
      .split(/[/?#]/)[0];

    /* Sobrou um endereço do Instagram (sem usuário) ou algo inválido */
    if (/instagram\.com/i.test(limpo)) return '';
    return /^[A-Za-z0-9._]{1,30}$/.test(limpo) ? limpo : '';
  }

  function abrirEmail(dados) {
    const assunto = 'Indicação de cliente para o Compasso';
    const corpo = 'Instagram: ' + dados.instagram + '\nProfissão: ' + dados.profissao;
    window.location.href = 'mailto:' + emailDestino()
      + '?subject=' + encodeURIComponent(assunto)
      + '&body=' + encodeURIComponent(corpo);
  }

  formIndicar.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    limparErros();

    /* Robôs preenchem o campo-isca: finge sucesso e não envia nada */
    if (formIndicar.elements._honey.value) {
      mostrarStatus('Indicação enviada! Obrigado.', 'ok');
      return;
    }

    const usuario = normalizarInstagram(campoInstagram.value);
    const profissao = campoProfissao.value.trim();
    let primeiroErro = null;

    if (!usuario) {
      campoInstagram.setAttribute('aria-invalid', 'true');
      document.getElementById('erro-instagram').hidden = false;
      primeiroErro = campoInstagram;
    }
    if (!profissao) {
      campoProfissao.setAttribute('aria-invalid', 'true');
      document.getElementById('erro-profissao').hidden = false;
      primeiroErro = primeiroErro || campoProfissao;
    }
    if (primeiroErro) {
      primeiroErro.focus();
      return;
    }

    const dados = { instagram: '@' + usuario, profissao };

    /* Sem e-mail real configurado: abre o app de e-mail */
    if (emailProvisorio()) {
      mostrarStatus('Abrindo seu aplicativo de e-mail para concluir o envio…', 'ok');
      abrirEmail(dados);
      return;
    }

    botaoEnviar.disabled = true;
    mostrarStatus('Enviando…', 'ok');

    try {
      const resposta = await fetch('https://formsubmit.co/ajax/' + encodeURIComponent(emailDestino()), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: 'Indicação de cliente para o Compasso',
          _template: 'table',
          _captcha: 'false',
          Instagram: dados.instagram,
          'Profissão': dados.profissao,
        }),
      });
      const retorno = await resposta.json().catch(() => ({}));
      if (!resposta.ok || String(retorno.success) === 'false') throw new Error('falha no envio');

      formIndicar.reset();
      mostrarStatus('Indicação enviada! Obrigado por ajudar o Compasso a crescer.', 'ok');
      /* Libera o botão para uma nova indicação sem precisar fechar a janela */
      botaoEnviar.disabled = false;
    } catch (erro) {
      const assunto = encodeURIComponent('Indicação de cliente para o Compasso');
      const corpo = encodeURIComponent('Instagram: ' + dados.instagram + '\nProfissão: ' + dados.profissao);
      mostrarStatus(
        'Não foi possível enviar agora. <a href="mailto:' + emailDestino() + '?subject=' + assunto
        + '&body=' + corpo + '">Enviar pelo seu e-mail</a>.',
        'erro',
        true
      );
      botaoEnviar.disabled = false;
    }
  });
}

/* Navegadores antigos sem <dialog>: o botão "Indicar um cliente" abre o e-mail em vez de ficar parado */
if (modalIndicar && typeof modalIndicar.showModal !== 'function') {
  document.querySelectorAll('[data-abrir-indicacao]').forEach((botao) => {
    botao.addEventListener('click', () => {
      const destino = (modalIndicar.dataset.email || '').trim();
      const assunto = encodeURIComponent('Indicação de cliente para o Compasso');
      const corpo = encodeURIComponent('Instagram da pessoa:\nProfissão:');
      window.location.href = 'mailto:' + destino + '?subject=' + assunto + '&body=' + corpo;
    });
  });
}
