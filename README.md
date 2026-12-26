# Site da Autoestima Melissa

Site estático em HTML, CSS e JavaScript. Não precisa instalar nada.

## Ver o site

Abra o arquivo `index.html` no navegador.

## Mudar produtos

Edite só o arquivo `js/produtos.js`. Cada produto é um bloco como este:

```js
{
  nome: 'Melissa Kitten Heel Slide',
  marca: 'Melissa',
  preco: 249.90,
  numeracao: '33/34 ao 39/40',
  foto: 'imagens/produtos/kitten-heel-slide.jpg',
  pendente: ''
},
```

- **Preço:** use ponto, não vírgula. Com `null`, aparece "Consulte o preço".
- **Foto:** coloque o arquivo em `imagens/produtos/`. Use fotos quadradas, de cerca de 800 x 800 px e até 200 KB.
- **Pendente:** é um aviso que aparece no card. Deixe `''` quando estiver tudo certo.
- **Novo produto:** copie um bloco inteiro, com a vírgula do final, e mude os dados.
- **Remover:** apague o bloco inteiro.

## Colocar as outras fotos e o logotipo

No `index.html`, procure por "Troque". Os comentários mostram onde entram a foto do banner, a foto da fachada e o logotipo.

## Mudar o WhatsApp

Troque o número em `js/script.js` (primeiras linhas) e no `index.html`.

## Antes de publicar

- [ ] Enviar o logotipo da loja
- [ ] Enviar as fotos do banner, da fachada e dos produtos
- [ ] Confirmar que a permissão de uso das fotos vale para um site próprio
- [ ] Confirmar nomes e numeração e limpar os campos `pendente`
- [ ] Conferir todos os preços

## Publicar

Envie para uma hospedagem de sites estáticos: `index.html` e as pastas `css`, `js` e `imagens`.

**Não envie** a pasta `imagens/_referencia-instagram`. Ela serve só para consulta.

## Pastas

```
index.html            página
css/style.css         cores, fontes e layout
js/produtos.js        lista de produtos
js/script.js          menu, filtro e links do WhatsApp
imagens/logo/         logotipo da loja
imagens/banners/      foto do banner e da fachada
imagens/produtos/     fotos dos produtos
imagens/campanhas/    material de campanha autorizado
imagens/icones/       ícone da aba do navegador
```
