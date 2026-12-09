// ***Retorne apenas os produtos com preço maior que 100.
// const produtos = [
//   { nome: "Notebook", preco: 3000 },
//   { nome: "Mouse", preco: 50 },
//   { nome: "Teclado", preco: 150 }
// ];
//
// const produto = produtos.filter((produto)=>produto.preco > 100)
//
// console.log(produto);


// ***👉 Encontre o usuário com id = 2.
// const usuarios = [
//   { id: 1, nome: "Ana" },
//   { id: 2, nome: "Carlos" },
//   { id: 3, nome: "João" }
// ];
//
// let usuario = usuarios.find((usuario)=> usuario.id == 2)
//
// console.log(usuario.nome);


// ***👉 Retorne apenas usuários maiores de 18 e ativos
// const usuarios = [
//   { nome: "Ana", idade: 20, ativo: true },
//   { nome: "Carlos", idade: 17, ativo: true },
//   { nome: "João", idade: 25, ativo: false }
// ];
// FILTER junto com MAP, pq o filter somente retorna um array completo, para individualizar usa o MAP
// let usuario = usuarios.filter((usuario)=> usuario.idade >= 18).map((usuario)=> {
//     console.log(usuario.nome);
//
// })

// ***👉 Crie um novo array com:
// const produtos = [
//   { nome: "Notebook", preco: 3000 },
//   { nome: "Mouse", preco: 50 }
// ];
//
// let novoArray = []
//
// produtos.map((produto) => {
//     let obj = {
//         produto: produto.nome,
//         preco: produto.preco,
//         precoFormatado: `R$ ${produto.preco}`
//     }
//     novoArray.push(obj)
// })
//
// console.log(novoArray);

//👉 Encontre o usuário com nome "João"
// const usuarios = [
//   { id: 1, nome: "Ana" },
//   { id: 2, nome: "Carlos" },
//   { id: 3, nome: "João" }
// ];
//
// let usuario = usuarios.find((usuario)=> usuario.nome === "João")
//
// console.log(usuario);


// 👉 Adicione mais 2 produtos ao carrinho
const carrinho = [
  { produto: "Camisa", preco: 50 }
];
// o array acima nao pertence a questao, somente pegue para se fosse juntar 2 arrays
const produtos = [
  { nome: "Notebook", preco: 3000 },
  { nome: "Mouse", preco: 50 }
];
//***resolvido para se fosse juntar um arrray no outro

carrinho.push(...produtos.map((item)=> item))


//***
// let produto1 = produtos[0]
// carrinho.push(produto1)
//
// let produto2 = produtos[1]
// carrinho.push(produto2)
//
console.log(carrinho);


// 👉 Aplique 10% de desconto em todos os produtos
// const produtos = [
//   { nome: "Notebook", preco: 3000 },
//   { nome: "Mouse", preco: 50 }
// ];
//
// produtos.map((produto)=> {
//     produto.preco = (produto.preco)*0.90
// }
// )
// console.log(produtos);


// 👉 Retorne um array somente com os totais dos pedidos pagos
// const pedidos = [
//   { id: 1, total: 100, pago: true },
//   { id: 2, total: 200, pago: false },
//   { id: 3, total: 150, pago: true }
// ];
//
// let pedidosPagos = []
// let soma = 0
//
// pedidos.map((pedido)=> {
//     if (pedido.pago) {
//         soma = soma + pedido.total
//     }
// })
//
// console.log(`Total da soma é ${soma}`);


// 👉 Verifique se existe um usuário com email "teste@email.com"
// const usuarios = [
//   { nome: "Ana", email: "ana@email.com" },
//   { nome: "Carlos", email: "carlos@email.com" }
// ];
//
// const usuario = usuarios.find((usuario)=> usuario.email == "carlos@email.com")
//
// if (usuario === undefined) {
//     console.log(`Email não existe`);
//    
// } else {
//     console.log(`Email ${usuario.email} existe`);
// }


