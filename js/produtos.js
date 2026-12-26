/*
  LISTA DE PRODUTOS: é só aqui que você muda nome, preço e foto.

  nome      nome do modelo
  marca     'Melissa' ou 'Petite Jolie' (usado no filtro)
  preco     número com ponto: 349.90. Deixe null para mostrar "Consulte o preço"
  numeracao texto livre, por exemplo '33/34 ao 39/40'. Deixe '' se não souber
  foto      caminho do arquivo: 'imagens/produtos/donna.jpg'. Deixe '' se não tiver
  pendente  aviso do que falta confirmar. Deixe '' quando estiver tudo certo
*/
const PRODUTOS = [
  {
    nome: 'Melissa Donna Platform',
    marca: 'Melissa',
    preco: 349.90,
    numeracao: '',
    foto: '',
    pendente: ''
  },
  {
    nome: 'Melissa Kitten Heel Slide',
    marca: 'Melissa',
    preco: 249.90,
    numeracao: '33/34 ao 39/40',
    foto: '',
    pendente: ''
  },
  {
    nome: 'Melissa Cozy Slide M-Lover Bold Platform',
    marca: 'Melissa',
    preco: 279.90,
    numeracao: '',
    foto: '',
    pendente: 'Nome a confirmar'
  },
  {
    nome: 'Melissa Harmony, bolsa + rasteira',
    marca: 'Melissa',
    preco: 189.90,
    numeracao: '',
    foto: '',
    pendente: 'Nome completo a confirmar'
  },
  {
    nome: 'Bolsa com pedras',
    marca: 'Petite Jolie',
    preco: 149.90,
    numeracao: '',
    foto: '',
    pendente: 'Marca e modelo a confirmar'
  },
  {
    nome: 'Rasteira com pedras',
    marca: 'Petite Jolie',
    preco: 99.90,
    numeracao: '',
    foto: '',
    pendente: 'Marca e modelo a confirmar'
  },
  {
    nome: 'Sandalinha com pedras',
    marca: 'Petite Jolie',
    preco: 119.90,
    numeracao: '',
    foto: '',
    pendente: 'Marca e modelo a confirmar'
  }
];
