
let circulo = document.querySelector(".circulo")
let imagem = document.querySelector(".copostar")

function trocarCor(cor){
    circulo.style.background = cor
}

function trocarImagem(img){
    imagem.src = img
}

function star(){
    alert("STARBUCKS");
}

document.getElementById("coffee").addEventListener("click", star);