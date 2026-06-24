console.log("Sesion 2 - JavaScript");

const edad = 25;
const activo = true;

console.log(edad >= 18); 
console.log(edad < 18 && activo);

//////////////////////////////////////////

if (edad >= 18) {
    console.log("Eres mayor de edad");
} else if (edad > 18 && edad < 30) {
    console.log("Eres un adolescente");
} else {
    console.log("Eres un niño");
}

//////////////////////////////////////////

const nota = 4.5;

if (nota >= 4.5) {
  console.log("Excelente");
} else if (nota >= 3) {
  console.log("Aprobado");
} else {
  console.log("Reprobado");
}

//////////////////////////////////////////


const metodoPago = "tarjeta";

switch (metodoPago) {
  case "efectivo":
    console.log("Pago en efectivo");
    break;
  case "tarjeta":
    console.log("Pago con tarjeta");
    break;
  default:
    console.log("Método de pago no válido");
}

////////////////////////////////////////////

for (let i = 1; i <= 5; i++) {
    console.log("Número:", i);
}

//////////////////////////////////////////////////

const productos = ["Mouse", "Teclado", "Monitor"];

for (let i = 0; i < productos.length; i++) {
  console.log(productos[i]);
}

///////////////////////////////////////////////////

function evaluarnota(nota) {
    if (nota >= 3) {
        return "Aprobado";
    } else {
        return "Reprobado";
    }
}

console.log(evaluarnota(4.5));

////////////////////////////////////////////

