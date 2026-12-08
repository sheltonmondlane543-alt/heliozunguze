
console.log("Portfólio carregado com sucesso!");

const links = document.querySelectorAll("nav a");

links.forEach(function(link) {
    link.addEventListener("click", function() {
        console.log("Navegação: " + link.textContent);
    });
});
