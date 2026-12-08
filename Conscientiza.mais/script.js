// Faz os textos aparecerem suavemente ao rolar a página
document.documentElement.classList.add("js");

var itens = document.querySelectorAll(".revelar");
var observador = new IntersectionObserver(function (lista) {
    lista.forEach(function (item) {
        if (item.isIntersecting) item.target.classList.add("visivel");
    });
});

itens.forEach(function (el) { observador.observe(el); });
