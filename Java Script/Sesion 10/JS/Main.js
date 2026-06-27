const boton = document.getElementById("boton");
const mensaje = document.getElementById("mensaje");
const contenedor = document.getElementById("contenedor-departamentos");

const urlAPI = "https://api-colombia.com/api/v1/Department";

boton.addEventListener("click", obtenerDepartamento);

async function obtenerDepartamento() {
    try {
        mensaje.textContent = "Cargando departamentos...";
        
        const respuesta = await fetch(urlAPI);
        const departamentos = await respuesta.json();
        
        console.log(departamentos);
        mensaje.textContent = "¡Datos cargados con éxito!";

        contenedor.innerHTML= "";

        departamentos.forEach( dept => { 
            const parrafo = document.createElement("ul");
            parrafo.textContent = dept.name; 
            contenedor.appendChild(parrafo);
        });
         
    } catch (error) {
        console.error("No se cargaron los departamentos", error);
        mensaje.textContent = "No se cargaron los departamentos";
    }
};