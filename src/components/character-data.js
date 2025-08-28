import {LitElement, html} from 'lit-element';
import styles from './character-data-styles';

class CharacterData extends LitElement {
    constructor() {
        super();
    }

    static get properties() {
        return {
            id: { type: Number },
            image: { type: String },
            name: { type: String },
            species: { type: String },
            gender: { type: String },
        };
    }

    static get styles() {
        return [styles];
    }

    handleClick() {
        this.dispatchEvent(new CustomEvent("character-selected", {
            detail: { id: this.id },
            bubbles: true,
            composed: true
        }));
    }

    render () {
        return html`
            <img src="${this.image}" alt="${this.name}" @click="${this.handleClick}">
            <h3>${this.name}</h3>
            <p>Especie: ${this.species}</p>
            <p>Género: ${this.gender}</p>
        `;
    }
}

customElements.define('character-data', CharacterData);
