function saludarDesdeHTML() {
    const mensaje = document.querySelector("#mensajeHTML");
    mensaje.textContent = "Hola desde un evento escrito en HTML";
};


// PSe capturan btnPropiedad  y mensajePropiedad 

btnPropiedad.onclick = function () {
    mensajePropiedad.textContent = "Hola desde la propiedad onclick";
};

// PSe capturan btnListener y mensajeListener 

btnListener.addEventListener("click", function () {
    mensajeListener.textContent = "Hola desde addEventListener";
});

const btnEvents = document.getElementById("btnEvents")
btnEvents.addEventListener("click", function (event) {
    alert(event.type);
    console.log(event.target);
});

const formulario = document.querySelector("#formulario");

formulario.addEventListener("submit", function (event) {
  event.preventDefault();
  console.log("Formulario controlado con JavaScript");
  const df = new FormData(formulario);
  alert(df.get("nombre") + "-" + df.get("email"));

  eventoPersonalizado(dt.get("nombre")), dt.get("email")
});



function eventoPersonalizado(nombre, email) {
    const eventoUsuarioAgregado = new CustomEvent("usuario:agregado", {
      detail: {
        nombre: nombre,
        email: email
      }
    });
   
    document.dispatchEvent(eventoUsuarioAgregado); // Acá se llama el evento
}

document.addEventListener("usuario:agregado", function (event) {
    const usuario = event.detail;

    const item = document.createElement("li");
    item.textContent = usuario.nombre + " - " + + usuario.email;
    item.classList.add("usuario-destacado");
  
    listaUsuarios.append(item);
});
