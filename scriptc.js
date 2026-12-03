console.log("🍰 Sistema de A Confeitaria carregado com sucesso!");

const botaoEncomendar = document.querySelector(".btn-destaque");
const cards = document.querySelectorAll(".card");
const tagNovidade = document.querySelector(".tag-novidade");

// 1. Rolagem suave e aviso ao clicar em "Encomendar"
if (botaoEncomendar) {
    botaoEncomendar.addEventListener("click", function(event) {
        event.preventDefault();

        alert("🎂 Para fazer sua encomenda personalizada, chame a gente no WhatsApp que está no rodapé da página!");

        const contato = document.querySelector("#contato");
        if (contato) {
            contato.scrollIntoView({ behavior: "smooth" });
        }
    });
}

// 2. Abre o catálogo filtrando pela categoria do card clicado
if (cards.length > 0 && !window.location.pathname.includes("catalogo.html")) {
    const categorias = ["fatias", "brigadeiros", "doces", "caseiros"];
    cards.forEach(function(card, index) {
        card.style.cursor = "pointer";
        card.addEventListener("click", function() {
            const categoria = categorias[index] || "";
            window.location.href = categoria
                ? "catalogo.html?categoria=" + categoria
                : "catalogo.html";
        });
    });
}

// 3. Interatividade na etiqueta do topo: clicar muda o destaque do dia
const destaquesDoDia = [
    "🍰 Feito com Amor",
    "🍓 Morangos Frescos Hoje!",
    "🍫 Brigadeiro Gourmet Quentinho",
    "🎂 Bolos Personalizados Sob Encomenda",
    "☕ Bolo Caseiro Saindo do Forno!"
];

let contador = 0;

if (tagNovidade) {
    tagNovidade.style.cursor = "pointer";
    tagNovidade.title = "Clique para ver os avisos do dia!";

    tagNovidade.addEventListener("click", function() {
        tagNovidade.style.opacity = "0";

        setTimeout(function() {
            contador++;
            if (contador >= destaquesDoDia.length) {
                contador = 0;
            }
            tagNovidade.textContent = destaquesDoDia[contador];
            tagNovidade.style.opacity = "1";
        }, 300);
    });
}