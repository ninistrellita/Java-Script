console.log("Bienevenidos a la sesión 1 de JavaScript");


const nombre = "Ana";
let edad = 18;

edad = 19;

console.log(nombre); 
console.log(edad); 


let dato;


["HTML", "CSS", "JS"]


{ nombre: "Ana", edad; 18 }


console.log(saludar());

function saludar() {
    salida = "Holaaaaa";
    return salida;
}


const precio = 50000;
const cantidad = 2;
const subtotal = precio * cantidad;
const aplicaDescuento = subtotal >= 100000;

console.log(subtotal);
console.log(aplicaDescuento); 

const precioTexto = "15000";
const total = Number(precioTexto) * 3;
console.log(total);
console.log(Number("hola")); 

console.log(typeof nombre);
console.log(typeof edad);
console.log(typeof aplicaDescuento);
console.log(typeof dato);
console.log(typeof ["HTML", "CSS", "JS"]);
console.log(typeof saludar);
console.log(typeof { nombre: "Ana", edad: 18 });


const producto = "  teclado gamer  ";

producto.trim();        // "teclado gamer"
producto.toUpperCase(); // "  TECLADO GAMER  "
producto.includes("game"); // true
producto.trim().slice(0, 7);// "teclado"

console.log(producto.toUpperCase())
console.log(producto.trim())
console.log(producto.includes("game"))
console.log(producto.trim().slice(0, 7))


const tecnologias = ["HTML", "CSS", "JavaScript"];

console.log(tecnologias[0]);    // HTML
console.log(tecnologias.length); // 3
console.log(tecnologias.includes("JavaScript")); // true


const producto2 = {
    nombre: "Teclado",
    precio: 120000,
    disponible: true
};
  
console.log(producto2.nombre);
console.log(producto2.precio);
console.log(producto2.disponible);

function calcularTotal(precio, cantidad) {
    return precio * cantidad;
}
  
const totalCalculado = calcularTotal(50000, 2);
console.log(totalCalculado); // 100000