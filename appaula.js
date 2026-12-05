// const produtos = [
//   { nome: "Notebook", preco: 3000 },
//   { nome: "Mouse", preco: 50 },
//   { nome: "Teclado", preco: 150 }
// ];
//MAP - substitui o FOR
// produtos.map((produto) => {
//     console.log(produto.nome);
// })

//FIND - encontra um resultado e restorna
// const produto = produtos.find((produto) => produto.preco > 100)
//
// console.log(produto.nome);

//FILTER
//const produto = produtos.filter((produto) => produto.preco > 100)
//
// console.log(produto);

//PUSH - insere elementos dentro de arrays
//
//let novoProduto = { nome: "Mousepad", preco: 200 }
//
//produtos.push(novoProduto)
//
//console.log(produtos);
//***********************************************************************

// const usuarios = [
//   { id: 1, nome: "Ana", idade: 20, ativo: true },
//   { id: 2, nome: "Carlos", idade: 17, ativo: true },
//   { id: 3, nome: "João", idade: 25, ativo: false },
//   { id: 4, nome: "Marina", idade: 30, ativo: true },
// ];
// const usuariosAtivos = usuarios.filter((usuario) => usuario.ativo)
//
// console.log(usuariosAtivos);
//
// const usuario = usuarios.find((usuario) => usuario.nome === "João")
//
// console.log(usuario);

const clientes = [
  {
    id: 1,
    nome: "Ana",
    ativo: true,
    endereco: { cidade: "Fortaleza", uf: "CE" },
    compras: [
      { produto: "Notebook", valor: 3000, quantidade: 1 },
      { produto: "Mouse", valor: 50, quantidade: 2 },
    ],
  },
  {
    id: 2,
    nome: "Carlos",
    ativo: false,
    endereco: { cidade: "São Paulo", uf: "SP" },
    compras: [{ produto: "Teclado", valor: 150, quantidade: 1 }],
  },
  {
    id: 3,
    nome: "João",
    ativo: true,
    endereco: { cidade: "Recife", uf: "PE" },
    compras: [],
  },
  {
    id: 4,
    nome: "Marina",
    ativo: true,
    endereco: { cidade: "Fortaleza", uf: "CE" },
    compras: [
      { produto: "Monitor", valor: 900, quantidade: 2 },
      { produto: "Cabo HDMI", valor: 30, quantidade: 3 },
      { produto: "Mouse", valor: 50, quantidade: 1 },
    ],
  },
];

// const usuarioFiltrados = clientes.filter((cliente) => cliente.ativo && cliente.endereco.uf === "CE")
//
// usuarioFiltrados.map((usuario) => {
//     console.log(usuario.nome);
//
// })


// let novoArray = []
//
// clientes.map((cliente) => {
//     let obj = {
//         nome: cliente.nome,
//         endereco: cliente.endereco
//     }
//     novoArray.push(obj)
// })
//
// console.log(novoArray);

// ***INCOMPLETO
// function adicionarCompras(clienteId,compras) {
//     const cliente = clientes.find((cliente) => clienteId === cliente.id)

// }


// 20. Desafio final: monte um "carrinho" (array vazio) e um "recusados"
//     (array vazio) a partir desta lista de pedidos:
//     [{ sku: "A1", qtd: 2 }, { sku: "B2", qtd: 1 },
//      { sku: "E5", qtd: 150 }, { sku: "C3", qtd: 1 }, { sku: "Z9", qtd: 1 }]
//     Para cada pedido:
//       - se o sku não existir no estoque (find), faça push em recusados
//         { sku, motivo: "inexistente" };
//       - se a qtd pedida for maior que a do estoque, push em recusados
//         { sku, motivo: "sem estoque" };
//       - senão, push em carrinho { nome, qtd, subtotal }.
//     Ao final, exiba carrinho e recusados.
// const estoque = [
//   { sku: "A1", nome: "Camisa", preco: 80, qtd: 10, tags: ["roupa", "verao"] },
//   { sku: "B2", nome: "Jaqueta", preco: 300, qtd: 0, tags: ["roupa", "inverno"] },
//   { sku: "C3", nome: "Tenis", preco: 250, qtd: 4, tags: ["calcado", "esporte"] },
//   { sku: "D4", nome: "Bone", preco: 60, qtd: 25, tags: ["acessorio", "verao"] },
//   { sku: "E5", nome: "Meia", preco: 20, qtd: 100, tags: ["roupa", "esporte"] },
// ];
// let pedidos = [
//     { sku: "A1", qtd: 2 },
//     { sku: "B2", qtd: 1 },
//     { sku: "E5", qtd: 150 },
//     { sku: "C3", qtd: 1 },
//     { sku: "Z9", qtd: 1 }
// ];


