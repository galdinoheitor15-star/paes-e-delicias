// Cardápio da Pães & Delícias, transcrito de fotos do cardápio impresso publicadas por clientes no Google.
// Fonte de cada categoria em `fonte`: "ago/2026" (foto mais recente, loja do Nassau) ou "jul/2025".
// Preço em reais; null = "consultar". Trocar pelos preços oficiais da casa antes de publicar.

export const WHATS = '5581999340408';

export const CATEGORIAS = [
  {
    id: 'cafe', nome: 'Cafeteria', mao: 'pra começar', fonte: 'ago/2026',
    foto: 'cappuccino-folha', nota: 'Bola de sorvete em qualquer bebida: + R$ 10.',
    itens: [
      ['Cappuccino da Pães', 17, 'A receita da casa'],
      ['Chocolate quente', 17, 'Chocolate meio amargo derretido e leite'],
      ['Chocolate gelado', 16],
      ['Caramelo macchiato', 16],
      ['Espresso', 8],
      ['Espresso duplo', 13],
      ['Café com leite', 13],
      ['Café coado de Taquaritinga', 7],
      ['Café descafeinado', 8],
      ['Chá Twinings', 13, 'Sabores na loja'],
      ['Leite quente', 7],
      ['Água com gás', 7],
      ['Refrigerante 350 ml', 9],
    ],
  },
  {
    id: 'croissant', nome: 'Croissants', mao: 'folhados', fonte: 'ago/2026',
    foto: 'croissant-parma', nota: 'Conforme a vitrine do dia.',
    itens: [
      ['Camarão Prime', 40, 'Camarão com cream cheese'],
      ['Parma e brie', 40, 'Presunto de parma e queijo brie'],
      ['Caprese', 40, 'Parma, creme chèvre, rúcula, tomate-cereja e pesto'],
      ['Carne de sol', 37, 'Carne de sol com cream cheese'],
      ['Queijo do reino', 37, 'Queijo do reino derretido'],
      ['Charque', 34, 'Charque desfiada com muçarela'],
      ['Chicken', 34, 'Pasta de frango com chia'],
      ['Especial', 28, 'Presunto especial e queijo minas'],
      ['Tradicional', 18, 'Com geleia e manteiga'],
      ['Croissant com Nutella e gelato', 45, 'Com cobertura de chocolate quente, para dividir'],
    ],
  },
  {
    id: 'chapa', nome: 'Toast e chapa', mao: 'café da manhã', fonte: 'jul/2025',
    foto: 'tapioca-carne', nota: 'Todos os ovos são de capoeira, de galinhas criadas sem gaiola.',
    itens: [
      ['Toast Italy', 40, 'Ovos mexidos, pão campanha, parma e parmesão'],
      ['Toast Florença', 40, 'Ovos mexidos, creme chèvre, parma e rúcula'],
      ['Toast Napoli', 35, 'Ovos mexidos, parma e molho de tomate da casa'],
      ['Toast American', 35, 'Ovos mexidos, pão campanha, bacon e molho parmesão'],
      ['Tapioca de charque com requeijão', 20],
      ['Tapioca de carne de sol', 20],
      ['Tapioca de queijo do reino', 20],
      ['Tapioca de coco com queijo coalho', 17],
      ['Crepioca de charque e coalho', 28, 'Com mix de folhas'],
      ['Misto quente', 18],
      ['Pão com ovos de capoeira', 12],
      ['Pão com queijo coalho', 12],
      ['Omelete de frango', 22],
    ],
  },
  {
    id: 'sanduiche', nome: 'Sanduíches', mao: 'no pão de campanha', fonte: 'jul/2025',
    foto: 'croissant-sanduiche', nota: 'Hambúrguer a partir das 15h. Salada: + R$ 5.',
    itens: [
      ['Mestre Vitalino', 35, 'Charque acebolada, queijo meia cura e pimenta biquinho'],
      ['Gonzagão', 35, 'Cupim desfiado, mostarda dijon e pesto de manjericão'],
      ['Borborema', 35, 'Frango desfiado, creme de milho, muçarela e agrião'],
      ['London', 35, 'Rosbife, queijo derretido, maionese e cebola roxa'],
      ['Hambúrguer da Pães', 25, 'Brioche, 120 g, cheddar e cream cheese'],
      ['Hambúrguer da Pães duplo', 30, 'Brioche, dois de 120 g, cheddar e cream cheese'],
    ],
  },
  {
    id: 'doces', nome: 'Doces', mao: 'a vitrine', fonte: 'ago/2026',
    foto: 'tartalette', nota: 'Conforme a vitrine do dia.',
    itens: [
      ['70% Callebaut', 30, 'Bolo de chocolate com ganache 70% amargo'],
      ['Língua de gato', 28, 'Bolo de chocolate com ganache ao leite'],
      ['Ópera sem adição de glúten', 26, 'Bolo de amêndoas com creme de café'],
      ['Éclair au chocolat', 26, 'Creme de chocolate belga e cobertura meio amarga'],
      ['Cheesecake', 26, 'Com frutas vermelhas'],
      ['Red velvet', 26, 'Massa vermelha com creme de queijo'],
      ['Torta holandesa', 26, 'Base de biscoito banhada no chocolate'],
      ['Torta de nozes', 26, 'Pão de ló com creme de nozes'],
      ['Tartalette mixte', 24, 'Sablé, crème pâtissière, mousse de limão, morangos e merengue'],
      ['Tartalette de morango', 24, 'Sablé, crème pâtissière e morangos frescos'],
      ['Tartalette de limão', 24, 'Sablé, mousse de limão e merengue italiano'],
      ['Pudim de leite', 18],
      ['Macaron', 7],
    ],
  },
  {
    id: 'salgados', nome: 'Salgados', mao: 'pra levar', fonte: 'ago/2026',
    foto: 'cafe-centro', nota: 'Torta salgada e empada: preço de jul/2025.',
    itens: [
      ['Coxinha coquetel, 100 g', 10],
      ['Pão de queijo, 100 g', 9],
      ['Coxinha de frango com requeijão', 8],
      ['Empada de frango', 8],
      ['Empada de camarão', 8],
      ['Torta salgada de frango', 18, 'Fatia, com mix de folhas'],
    ],
  },
  {
    id: 'festa', nome: 'Kit festa', mao: 'pra comemorar', fonte: 'quadro da loja',
    foto: 'bolos-inteiros', nota: 'Torta em outro sabor: + R$ 20.',
    itens: [
      ['Kit 1', 79.9, '100 salgados tipo coquetel com molho rosé'],
      ['Kit 2', 144.9, '100 salgados + torta de 1 kg: brigadeiro, crocante, chocolate ou prestígio'],
      ['Kit 3', null, '100 salgados + torta de 1 kg + 50 docinhos'],
    ],
  },
].map(c => ({
  ...c,
  itens: c.itens.map(([nome, preco, desc], i) => ({ id: `${c.id}-${i}`, nome, preco, desc: desc || '' })),
}));

export const ITENS = new Map(CATEGORIAS.flatMap(c => c.itens.map(it => [it.id, { ...it, cat: c.nome }])));

export const reais = v => v == null ? 'consultar' : v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
