class MiSaludo extends HTMLElement {
    constructor() {
      super();
      this.textContent =
        "Hola, soy un componente";
    }
}
  
customElements.define(
    "mi-saludo", MiSaludo);

class TarjetaPerfil extends HTMLElement {
    constructor() {
        super(); // Llama al constructor de HTMLElement
        this.innerHTML = `
            <div class="card">
                <img src="img/nv.jpg" alt="Eve">
                <h3>Evelyn</h3>
                <p>Es la mas linda, la amo</p>
            </div>
            `;
        }   
}
customElements.define("tarjeta-perfil", TarjetaPerfil);

class MiComponente extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
    }
}

class MiTarjetaShadow extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
  
      // Inyectamos estilos y estructura directamente en el Shadow DOM
      this.shadowRoot.innerHTML = `
        <style>
          p { /* Este estilo solo afecta a los <p> dentro de este Shadow DOM */
            color: #ff4db5;
            font-weight: bold;
          }
          .card {
            width: 10%;
            padding: 20px;
            border-radius: 10px;
            background-color: #ff96d3;
            border: 3px solid #ff4db5;
            font-family: Arial, sans-serif;
          }
        </style>
  
        <div class="card">
          <h2>Hola desde mi Web Component</h2>
          <p>Este párrafo está dentro del Shadow DOM.</p>
        </div>
      `;
    }
}
customElements.define("shadow-tarjeta", MiTarjetaShadow);

const template = document.querySelector("#template-producto");
const contenedorProductos = document.querySelector("#contenedor-productos");

const clone = document.importNode(template.content, true); 

clone.querySelector(".nombre").textContent = "Mouse Gamer";
clone.querySelector(".precio").textContent = "Precio: $85.000";

contenedorProductos.append(clone);