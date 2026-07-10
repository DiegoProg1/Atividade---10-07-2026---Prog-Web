let listaDeFilmes = [
  { nome: "The Invitation Game", avaliacao: 5, visto: true },
  { nome: "Hackers", avaliacao: 4, visto: false },
  { nome: "The Social Network", avaliacao: 3, visto: false },
  { nome: "Pirates of Silicon Valley", avaliacao: 5, visto: true },
];

for (let i = 0; i < listaDeFilmes.length; i++) {
  let filme = listaDeFilmes[i];
  console.log(
    "Nome: " + filme.nome + " - Avaliação: " + filme.avaliacao + " estrelas - Visto: " + (filme.visto ? "Sim" : "Não")
  );
}
