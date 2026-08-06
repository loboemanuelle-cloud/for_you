// =========================
// PEGANDO ELEMENTOS DO HTML
// =========================

const botao = document.getElementById("surpriseButton");

const caixa = document.getElementById("messageBox");


// =========================
// MENSAGENS
// =========================

const mensagens = [

"Você faz meus dias mais felizes. 🤍",

"Obrigada por fazer parte da minha vida.",

"Espero que este pequeno site consiga fazer você sorrir.",

"Demorei muito mais tempo fazendo isso do que gostaria de admitir. 😭",

"Se encontrar algum bug... finge que foi intencional. ♡"

];


// =========================
// QUAL MENSAGEM ESTÁ SENDO MOSTRADA
// =========================

let indice = 0;


// =========================
// OUVIR O CLIQUE DO BOTÃO
// =========================

botao.addEventListener("click", mostrarMensagem);


// =========================
// FUNÇÃO
// =========================

function mostrarMensagem(){

    caixa.innerHTML = `

        <div class="card">

            <h3>For You ♡</h3>

            <p>${mensagens[indice]}</p>

        </div>

    `;

    indice++;

    if(indice >= mensagens.length){

        indice = 0;

    }

}

console.log("Oi, amor. Sim, eu realmente fiz um site inteiro pra você. 😌");

document.title = "For my favorite person ♡";
setTimeout(() => {

    document.title = "Você ainda está aqui? 👀";

},3000);
setTimeout(() => {

    document.title = "For my favorite person ♡";

},6000);

let cliques = 0;

botao.addEventListener("click", function(){

    cliques++;

    if(cliques == 8){

        alert("Ok... você realmente gosta desse botão KKKKK 🤍");

    }
    if(cliques == 15){

    alert("Prometo que acabou... ou será que não? 👀");
    }

});

// ==========================
// CORAÇÕES AO CLICAR
// ==========================

document.addEventListener("click", function(e){

    const coracao = document.createElement("div");

    coracao.innerHTML = "🤍";

    coracao.classList.add("heart");

    coracao.style.left = e.pageX + "px";

    coracao.style.top = e.pageY + "px";

    document.body.appendChild(coracao);

    setTimeout(function(){

        coracao.remove();

    },2000);

});

const tituloOriginal = document.title;

window.addEventListener("blur", function(){

    document.title = "Volta aqui... 🥺";

});

window.addEventListener("focus", function(){

    document.title = tituloOriginal;

});