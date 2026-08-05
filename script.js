 console.log("JavaScript carregou");
 // Seleciona os botões pelo ID
 const noBtn = document.getElementById("noBtn");
 const yesBtn =document.getElementById("yesBtn");
 // Quando o mouse passar por cima do botão "Não"
 noBtn.addEventListener("mouseover", () => {
    // Largura disponível na tela
    const maxX = window.innerWidth - noBtn.offsetWidth;

    // Altura disponível na tela
    const maxY = window.innerHeight - noBtn.offsetHeight;

    // Gera posições aleatorias
    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    // Faz o botão fugir
    noBtn.style.position = "absolute";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
 });

 // Quando clicar no sim
 yesBtn.addEventListener("click", () => {
    alert("Eu sei que você quer hihi, espera só mais um pouquinho ❤️");
 })
 // Quando clicar no sim
yesBtn.addEventListener("click", () => {
    window.open("https://youtu.be/hh9WgYHRuhU?si=qG1yroC9FFqaa-uO", "_blank"); // Coloque o seu link aqui
});