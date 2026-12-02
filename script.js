const nome = document.querySelector(".nome");
const imagem = document.querySelector(".imagem");
const titulo = document.querySelector(".title");
const descricao = document.querySelector(".description");
const botao = document.querySelector(".button");

function changeModel(ModelName,title,description,imagePath){
    nome.innerText = ModelName;
    titulo.innerHTML = title;
    descricao.innerHTML = description;
    imagem.src = imagePath;
    botao.innerText = "Alugue a " + ModelName;
    botao.href = "https://wa.me/67998257479?text=" + 
        encodeURIComponent("Olá, quero alugar a " + ModelName);
}