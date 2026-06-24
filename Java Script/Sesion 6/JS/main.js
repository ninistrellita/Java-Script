const mensaje = document.querySelector("#mensaje");
const btnTextContent = document.querySelector("#btnTextContent");
const btnTextHTML = document.querySelector("#btnTextHTML");
const btnLimpiar = document.querySelector("#btnLimpiar");
const btnAlternar = document.querySelector("#btnAlternar"); 
const btnVerificar = document.querySelector("#btnVerificar"); 
const btnReemplazarClase = document.querySelector("#btnReemplazarClase");
const enlace = document.querySelector("#enlace");
const btnLeer = document.querySelector("#btnLeer");
const btnCambiar = document.querySelector("#btnCambiar");
const botonEnviar = document.querySelector("#botonEnviar");
const btnHabilitar = document.querySelector("#btnHabilitar");

btnLeer.addEventListener("click", function () {
  const valorHref = enlace.getAttribute("href");

  console.log("El href del enlace es:", valorHref);
});

btnTextContent.addEventListener("click", function () {
    mensaje.textContent = "¡Hola Nini <3!";
    mensaje.classList.add("resultado-texto");
});
  
btnTextHTML.addEventListener("click", function () {
    mensaje.innerHTML = "Yeiii";
    mensaje.classList.add("resultado-html");
});

btnLimpiar.addEventListener("click", function () {
    mensaje.textContent = "Mensaje inicial";
    mensaje.className = "";
});


function alternarMensaje() {
    mensaje.classList.toggle("oculto");
}
btnAlternar.addEventListener("click", alternarMensaje);
  
function verificarClase() {
    if (mensaje.classList.contains("resultado-html")) {
      console.log("El mensaje tiene estilo de innerHTML");
    } else {
      console.warn("El mensaje NO tiene estilo de innerHTML");
    }
}
btnVerificar.addEventListener("click", verificarClase);
  
function reemplazarClase() {
    if (mensaje.classList.contains("resultado-texto")) {
      mensaje.classList.replace("resultado-texto", "resultado-html");
      mensaje.innerHTML = "Ahora el mensaje cambió de estilo";
    } else {
      alert("Primero usa el botón textContent para aplicar la clase resultado-texto");
    }
}
btnReemplazarClase.addEventListener("click", reemplazarClase);


function leer() {
    const valorHref = enlace.getAtribute("href");
    alert(valorHref)
};

btnLeer.addEventListener("click", leer);

btnCambiar.addEventListener("click", function () {
    enlace.setAttribute("href", "https://youtu.be/a2Zqdo9RbNs?si=jy4w5KYMYAGy66ot");
    enlace.textContent = "Ir a ver Enhypen";
    console.log("El enlace fue cambiado");
  });

btnHabilitar.addEventListener("click", function () {
    botonEnviar.removeAttribute("disabled");
    console.log("El atributo disabled fue eliminado");
});
  
botonEnviar.addEventListener("click", function () {
    alert("Botón Enviar Habilitado");
});



  