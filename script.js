// ===============================
// MENSAGENS SUSTENTÁVEIS
// ===============================

const mensagens = [

    "🌿 Plantar árvores ajuda a proteger rios, animais e melhorar a qualidade do ar.",

    "💧 A irrigação inteligente economiza milhares de litros de água todos os dias.",

    "🚜 Máquinas modernas ajudam a reduzir desperdícios e aumentar a produção.",

    "🌎 Cuidar do solo hoje garante alimentos para as futuras gerações.",

    "🐝 As abelhas são responsáveis pela polinização de muitas plantações.",

    "🌱 A rotação de culturas ajuda a manter o solo fértil e saudável.",

    "☀️ A energia solar está sendo muito utilizada nas propriedades rurais.",

    "🌳 Preservar florestas ajuda no equilíbrio do clima e das chuvas.",

    "🚁 Drones agrícolas ajudam agricultores a monitorar plantações com precisão.",

    "🌾 O Brasil é um dos maiores produtores agrícolas do mundo."

];

function mostrarMensagem(){

    const numero = Math.floor(Math.random() * mensagens.length);

    document.getElementById("mensagem").innerHTML = mensagens[numero];

}

// ===============================
// AGRICULTOR INTERATIVO
// ===============================

const falas = [

    "👨‍🌾 Você sabia? O agro brasileiro alimenta milhões de pessoas no mundo inteiro!",

    "🌱 A agricultura sustentável protege a natureza e produz alimentos de qualidade.",

    "💧 Economizar água é uma das atitudes mais importantes no campo.",

    "🚜 Tratores modernos utilizam tecnologia para reduzir impactos ambientais.",

    "🌎 O equilíbrio entre produção e meio ambiente garante um futuro melhor.",

    "🐝 Sem as abelhas, muitas frutas e vegetais deixariam de existir.",

    "🌳 Plantar árvores perto dos rios ajuda a evitar erosões e enchentes.",

    "☀️ Muitas fazendas já utilizam energia solar para produzir energia limpa.",

    "🌾 O plantio direto ajuda a proteger o solo contra desgaste e erosão.",

    "🌿 Pequenas atitudes sustentáveis fazem uma enorme diferença para o planeta.",

    "🚁 Drones ajudam agricultores a identificar pragas sem desperdiçar produtos.",

    "🌦️ A tecnologia permite prever o clima e melhorar as colheitas.",

    "🥕 Agricultura sustentável significa produzir hoje sem prejudicar o amanhã.",

    "🌎 O agro e a natureza podem crescer juntos em equilíbrio.",

    "💚 Preservar o meio ambiente é cuidar do futuro de todos."

];

function trocarFala(){

    const numero = Math.floor(Math.random() * falas.length);

    document.getElementById("fala-agricultor").innerHTML = falas[numero];

}

// ===============================
// ANIMAÇÃO AUTOMÁTICA
// AGRICULTOR TROCA FALA SOZINHO
// ===============================

setInterval(() => {

    const numero = Math.floor(Math.random() * falas.length);

    document.getElementById("fala-agricultor").innerHTML = falas[numero];

}, 8000);

// ===============================
// EFEITO AO ROLAR A PÁGINA
// ===============================

const cards = document.querySelectorAll(".card");

window.addEventListener("scroll", () => {

    cards.forEach((card) => {

        const top = card.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){

            card.style.opacity = "1";
            card.style.transform = "translateY(0)";

        }

    });

});

// CONFIGURAÇÃO INICIAL DOS CARDS

cards.forEach((card) => {

    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition = "all 1s ease";

});
