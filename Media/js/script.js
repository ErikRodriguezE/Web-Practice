// tiene alcance global
let numero1 = 5;
// corto alcance
var nombre= "juan";
// no cambia el valor
const cedula= "1234555";

console.log(numero1);

// como se extrae cosas del html y mandar cosas
document.getElementById("mi_ciudad").innerText = "mi ciudad es bogota";

document.getElementById("mi_ciudad").innerHTML = "<p> mi ciudad es madird </p>";

let pais = document.getElementById("pais");
console.log(pais.textContent);