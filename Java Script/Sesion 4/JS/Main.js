console.log("A-Inicio");

function Tarea() {
    console.log("B-Desarrollo")
};

Tarea();

console.log("C-Final Tarea");

///////////////////////////////////

setTimeout(function() {
    console.log("pasaron 2 segundos");
}, 2000)

/////////////////////////////////////

console.log("Paso 1");

function Paso2 (){
    console.log("Pasaron 3 segundos")
};

setTimeout (Paso2, 3000);

console.log("Paso 3");

///////////////////////////////////////

function suma(num1,num2){
    return num1+num2
};

function resta(num1,num2){
    return num1-num2
};

function multiplicar(num1,num2){
    return num1*num2
};

function realizarOperacion(num1, num2, operacionCallback) {
    console.log(operacionCallback)
    operacionCallback(num1, num2);
};

realizarOperacion(5, 3, suma);
realizarOperacion(5, 3, multiplicar);
realizarOperacion(5, 3, resta)

////////////////////////////////////////////////////

setTimeout(function() {
    console.log("pasaron 1 segundos");
    setTimeout(function() {
        console.log("pasaron 2 segundos");
        setTimeout(function() {
            console.log("pasaron 3 segundos");
        }, 3000)
    }, 2000)
}, 1000)
