const nombre = prompt("¿Cuál es tu nombre?");
const aroma = prompt("¿Qué aroma te gusta?");
const cantidad = parseInt(prompt("¿Cuántas velas querés?"));

let precio = 5000;
let total = cantidad * precio;

const mensaje = "Hola " + nombre + ". Elegiste " + cantidad + 
" velas de aroma " + aroma + ". El total es $" + total;

