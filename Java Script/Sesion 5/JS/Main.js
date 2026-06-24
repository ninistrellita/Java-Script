////////////////////////////////////

const miPromesa = new Promise((resolve, reject) => {
    console.log("Creando mi promesa")
    const exito= false;
    if(exito){
        resolve("Operacion exitosa")
    }else{
        reject("Operacion fallida")
    }
});

const miPromesa2 = new Promise((resolve, reject) => {
    console.log("Creando mi promesa 2")
    const exito= true;
    if(exito){
        resolve("Operacion exitosa 2")
    }else{
        reject("Operacion fallida 2")
    }
});

const miPromesa3 = new Promise((resolve, reject) => {
    console.log("Creando mi promesa 3")

    fetch("../data/equipos_mundial_2026.json").then(r => r.json()).then(data => {
        console.log(typeof data);
        console.log(data);
        console.table(data.grupos);
    });
    
    const exito= false;
    if(exito){
        resolve("Operacion exitosa 3")
    }else{
        reject("Operacion fallida 3")
    }
});


console.log(typeof miPromesa)
console.log(miPromesa)

Promise.all.then((resultado) => {
    console.log("Exito", resultado);
}).catch((error) => {
    console.log("Error", error);
}).finally(()=> {
    console.log("Proceso finalizado");
})

///////////////////////////////////////

async function cargarEquiposMundial(){
    const respuesta = await fetch("../data/equipos_mundial_2026.json");
    const datos = await respuesta.json();
    console.log(typeof datos);
    console.log(datos);
    console.table(datos.equipos);
};
 
cargarEquiposMundial();



