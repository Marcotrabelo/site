(() => {
  'use strict';

  const WHATSAPP = '5561999124214';
  const MENSAGEM_GERAL = 'Olá! Conheci a Autoestima Melissa pelo site e gostaria de mais informações.';

  const linkWhatsApp = (mensagem) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`;
  const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

  const criar = (tag, classe, texto) => {
    const elemento = document.createElement(tag);
    if (classe) elemento.className = classe;
    if (texto) elemento.textContent = texto;
    return elemento;
  };

  /* Links gerais do WhatsApp */
  document.querySelectorAll('[data-whatsapp]').forEach((link) => {
    link.href = linkWhatsApp(MENSAGEM_GERAL);
  });

  /* Produtos */
  const lista = document.getElementById('lista-produtos');
  const aviso = document.getElementById('aviso-filtro');
  const filtros = document.querySelectorAll('[data-filtro]');

  const criarFoto = (produto) => {
    if (!produto.foto) return criar('div', 'produto__foto espaco-foto', 'Foto a enviar');
    const foto = criar('img', 'produto__foto');
    foto.loading = 'lazy';
    foto.width = 600;
    foto.height = 600;
    foto.alt = produto.nome;
    foto.src = produto.foto;
    return foto;
  };

  const criarCard = (produto) => {
    const card = criar('li', 'produto');
    const dados = criar('div', 'produto__dados');

    dados.append(
      criar('p', 'produto__marca', produto.marca),
      criar('h3', 'produto__nome', produto.nome)
    );
    if (produto.numeracao) dados.append(criar('p', 'produto__detalhe', `Numeração: ${produto.numeracao}`));
    if (produto.pendente) dados.append(criar('p', 'produto__pendente', `[${produto.pendente}]`));

    const preco = produto.preco === null ? 'Consulte o preço' : moeda.format(produto.preco);
    dados.append(criar('p', 'produto__preco', preco));

    const botao = criar('a', 'botao botao--contorno', 'Consultar');
    botao.href = linkWhatsApp(`Olá! Vi a ${produto.nome} no site e gostaria de consultar numeração e disponibilidade.`);
    botao.target = '_blank';
    botao.rel = 'noopener';
    botao.setAttribute('aria-label', `Consultar ${produto.nome} no WhatsApp`);
    dados.append(botao);

    card.append(criarFoto(produto), dados);
    return card;
  };

  const mostrar = (marca) => {
    const itens = PRODUTOS.filter((produto) => marca === 'Todos' || produto.marca === marca);
    lista.replaceChildren(...itens.map(criarCard));
    return itens.length;
  };

  filtros.forEach((filtro) => {
    filtro.addEventListener('click', () => {
      filtros.forEach((outro) => outro.setAttribute('aria-pressed', String(outro === filtro)));
      const total = mostrar(filtro.dataset.filtro);
      aviso.textContent = total === 1 ? '1 produto exibido' : `${total} produtos exibidos`;
    });
  });

  mostrar('Todos');

  /* Menu no celular */
  const botaoMenu = document.querySelector('.menu-botao');
  const menu = document.getElementById('menu');

  const abrirMenu = (aberto) => {
    menu.classList.toggle('aberto', aberto);
    botaoMenu.setAttribute('aria-expanded', String(aberto));
  };

  botaoMenu.addEventListener('click', () => abrirMenu(!menu.classList.contains('aberto')));
  menu.addEventListener('click', (evento) => {
    if (evento.target.closest('a')) abrirMenu(false);
  });
  document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape' && menu.classList.contains('aberto')) {
      abrirMenu(false);
      botaoMenu.focus();
    }
  });

  /* Botão flutuante: some quando a parte de baixo da tela já tem botões de WhatsApp */
  const flutuante = document.querySelector('.flutuante');
  if ('IntersectionObserver' in window) {
    const visiveis = new Set();
    const observador = new IntersectionObserver((entradas) => {
      entradas.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) visiveis.add(target);
        else visiveis.delete(target);
      });
      flutuante.classList.toggle('oculto', visiveis.size > 0);
    }, { rootMargin: '-85% 0px 0px 0px' });
    document.querySelectorAll('[data-tem-whatsapp]').forEach((secao) => observador.observe(secao));
  }
})();
