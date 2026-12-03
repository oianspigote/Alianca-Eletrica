const name = document.querySelector(".nome");
const image = document.querySelector(".imagem");
const title = document.querySelector(".title");
const description = document.querySelector(".description");
const button = document.querySelector(".button");

const modelos = [
  {
    nome: "Fusion",
    titulo: "Performance <br> e Eficiência",
    descricao: "A Fusion é uma bicicleta elétrica <br> de alta performance, ideal para <br> quem busca velocidade e eficiência.",
    imagem: "img/Fusion.webp",
  },
  {
    nome: "Etrek",
    titulo: "Conforto <br> e Praticidade",
    descricao: "A Etrek é para quem <br> quer o conforto de uma bike <br> leve e agil para o dia a dia.",
    imagem: "img/Etrek.webp",
  },
  {
    nome: "Ace",
    titulo: "Estilo e <br> Versatilidade",
    descricao: "A Ace combina praticidade, conforto e um design <br> moderno, ideal para quem busca liberdade e <br> comodidade nos deslocamentos do dia a dia.",
    imagem: "img/Ace.webp",
  },
];

const listaModelos = document.getElementById("modelos");

listaModelos.insertAdjacentHTML(
  "beforeend",
  modelos
    .map((m, i) => `<img class="model" src="${m.imagem}" alt="Bike Elétrica ${m.nome}" data-i="${i}">`)
    .join("")
);

listaModelos.addEventListener("click", (e) => {
    if (e.target.matches(".model")) changeModel(modelos[e.target.dataset.i]);
});

function changeModel({ nome, titulo, descricao, imagem }){
    name.innerText = nome;
    title.innerHTML = titulo;
    description.innerHTML = descricao;
    image.src = imagem;
    button.innerText = "Alugue a " + nome;
    button.href = "https://wa.me/67998257479?text=" + 
        encodeURIComponent("Olá, quero alugar a " + nome);
}