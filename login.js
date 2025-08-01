import { LitElement, html, css } from "lit";
import "https://cdn.jsdelivr.net/npm/@shoelace-style/shoelace@2.20.1/cdn/components/button/button.js";
import "https://cdn.jsdelivr.net/npm/@shoelace-style/shoelace@2.20.1/cdn/components/input/input.js";
import "https://cdn.jsdelivr.net/npm/@shoelace-style/shoelace@2.20.1/cdn/components/divider/divider.js";
import "./popup.js"; 

export class Login extends LitElement {
  static properties = {
    user: { type: String },
    contra: { type: String },
    errorU: { type: String },
    errorC: { type: String },
  };
  constructor() {
    super(); //inicializacion de lit element
    this.user = "";
    this.contra = "";
    this.errorU = "";
    this.errorC = "";
  }
  static styles = css`
    .login-container {
      display: flex;
      flex-direction: column;
      max-width: 400px;
      margin: 50px auto;
      background-color: white;
      padding: 25px;
      border-radius: 8px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
      font-family: "Nunito", sans-serif;
      font-optical-sizing: auto;
      font-style: normal;
    }

    h1 {
      text-align: center;
      color: #4682a9;
    }

    form {
      display: flex;
      flex-direction: column;
      margin-top: 10px;
    }
    label {
      margin-top: 10px;
    }
    sl-input {
      width: 100%;
      padding: 8px;
      margin: 5px 0 0 0;
      border: 1px solid #ccc;
      border-radius: 4px;
      color: #555;
    }

    .errores {
      color: red;
      font-size: 0.9rem;
      margin: 10px;
    }
    sl-button.pink::part(base) {
      --sl-input-height-medium: 48px;
      --sl-input-border-width: 4px;

      border-radius: 0;
      padding: 0 2rem;
      background-color: #4682a9;
      border-top-color: #91c8e4;
      border-left-color: #91c8e4;
      border-bottom-color: #749bc2;
      border-right-color: #749bc2;
      color: white;
      font-size: 16px;
      box-shadow: 0 2px 10px #0002;
      transition: var(--sl-transition-medium) transform ease,
        var(--sl-transition-medium) border ease;
    }

    sl-button.pink::part(base):hover {
      transform: scale(1.05) rotate(-1deg);
    }

    sl-button.pink::part(base):active {
      border-top-color: #749bc2;
      border-right-color: #91c8e4;
      border-bottom-color: #91c8e4;
      border-left-color: #749bc2;
      transform: scale(1.05) rotate(-1deg) translateY(2px);
    }

    sl-button.pink::part(base):focus-visible {
      outline: dashed 2px deeppink;
      outline-offset: 4px;
    }
    sl-button.pink {
      display: block;
      margin: 0 auto;
    }
  `;
  render() {
    return html`
      <div class="login-container">
        <h1>INICIAR SESION</h1>
        <sl-divider style="--width: 2px; --color:#b2c4d5;"></sl-divider>
        <form @submit=${(e) => e.preventDefault()}>
          <label for="user">Usuario</label>
          <sl-input
            @input=${(e) => this.Comprobaruser(e)}
            type="text"
            id="user"
            name="user"
            placeholder="Escriba su usuario"
          ></sl-input>
          <label class="errores">${this.errorU}</label>
          <label for="contrasena">Contrasena</label>
          <sl-input
            @input=${(e) => this.Comprobarcontra(e)}
            type="password"
            id="contrasena"
            name="contrasena"
            placeholder="Escriba su contrasena"
            password-toggle
          ></sl-input>
          <label class="errores">${this.errorC}</label>
          <sl-button type="button" class="pink" @click=${this.PopUp}>Ingresar</sl-button>
        </form>
      </div>
    `;
  }

  Comprobaruser(e) {
    this.user = e.target.value;
    if (this.user.length < 6) {
      this.errorU = "El usuario debe tener al menos 6 caracteres";
    } else if (!/^[A-Z]/.test(this.user)) {
      this.errorU = "El usuario debe comenzar con una letra mayúscula";
    } else {
      this.errorU = "";
    }
  }
  Comprobarcontra(e) {
    this.contra = e.target.value;
    const tieneunaMayus = /[A-Z]/.test(this.contra);
    const tieneSigno = /[!@#$%^&*(),.?":{}|<>]/.test(this.contra);
    if (this.contra.length < 8) {
      this.errorC = "La contrasena debe tener al menos 8 caracteres";
    } else if (!tieneSigno || !tieneunaMayus) {
      this.errorC =
        "La contrasena debe tener al menos una letra mayuscula y un signo especial";
    } else {
      this.errorC = "";
    }
  }

  PopUp() {
    if (this.errorU === "" && this.errorC === "") {
      const popup = document.createElement("pop-up");
      popup.userNombre = this.user;
      document.body.appendChild(popup);
    }
  }
}
customElements.define("login-ej", Login);

