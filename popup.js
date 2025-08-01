import { LitElement, html, css } from "lit";
import "https://cdn.jsdelivr.net/npm/@shoelace-style/shoelace@2.20.1/cdn/components/button/button.js";
import "https://cdn.jsdelivr.net/npm/@shoelace-style/shoelace@2.20.1/cdn/components/input/input.js";
import "https://cdn.jsdelivr.net/npm/@shoelace-style/shoelace@2.20.1/cdn/components/divider/divider.js";

export class PopUp extends LitElement {
  static properties = {
    userNombre: { type: String },
  };
  static styles = css`
    .popup {
      font-family: "Nunito", sans-serif;
      font-optical-sizing: auto;
      font-style: normal;
      display: flex;
      flex-direction: column;
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(0, 0, 0, 0.3);
      z-index: 1000;
    }

    .popup-content {
      background-color: white;
      padding: 20px;
      border-radius: 8px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    }

    sl-button.pink::part(base) {
      --sl-input-height-medium: 40px;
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
      <div class="popup">
      <div class="popup-content">
        <h2>Hola ${this.userNombre}</h2>
        <p>Has iniciado sesion correctamente</p>
        <sl-button class="pink" @click=${this.closePopup}>Cerrar</sl-button>
      </div>
      </div>
    `;
  }

  closePopup() {
    this.remove();
  }
}
customElements.define("pop-up", PopUp);
