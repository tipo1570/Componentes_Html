let votosWeb = 0;
let votosJs = 0;
let votosDb = 0;
let totalVotos = 0;

function votar(opcion) {
    if (opcion === 'web') votosWeb++;
    if (opcion === 'js') votosJs++;
    if (opcion === 'db') votosDb++;
    
    totalVotos = votosWeb + votosJs + votosDb;
    
    document.getElementById('votos-web').textContent = votosWeb;
    document.getElementById('votos-js').textContent = votosJs;
    document.getElementById('votos-db').textContent = votosDb;
    document.getElementById('total-votos').textContent = totalVotos;
    
    alert("¡Gracias por tu voto!");
    
    if (totalVotos % 5 === 0) {
        console.log("Total acumulado de votos: " + totalVotos);
    }
}