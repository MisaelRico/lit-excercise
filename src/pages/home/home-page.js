import { LitElement, html } from "lit-element";
import styles from "./home-page-styles"
import '../../components/character-data';

class HomePage extends LitElement {
  constructor() {
    super();
    this.characters = [];
    this.selectedCharacter = null;
  }

  static get styles() {
    return [styles]
  }

  static get properties() {
    return {
      characters: { type: Array },
      selectedCharacter: { type: Object }
    };
  }

  connectedCallback() {
    super.connectedCallback();
    this.fetchCharacters();
  }

  async fetchCharacters() {
    const response = await fetch('https://rickandmortyapi.com/api/character/');
    const data = await response.json();
    this.characters = data.results;
  }

  async handleCharacterSelected(e) {
    const id = e.detail.id;
    const response = await fetch(`https://rickandmortyapi.com/api/character/${id}`);
    const data = await response.json();
    this.selectedCharacter = data;
  }

  closeModal() {
    this.selectedCharacter = null;
  }

  render() {
    return html`
      <header>
        <img src="../../public/logotype.png" />
        <h1>Training</h1>
      </header>
      <h1>Personajes de Rick and Morty</h1>
      <div class='characters-container' @character-selected="${this.handleCharacterSelected}">
        ${this.characters.map(character => html`
          <character-data 
            id="${character.id}"
            image='${character.image}'
            name='${character.name}'
            species="${character.species}"
            gender="${character.gender}">
          </character-data>
        `)}
      </div>

      ${this.selectedCharacter ? html`
        <div class="modal" @click="${this.closeModal}">
          <div class="modal-content" @click="${e => e.stopPropagation()}">
            <span class="close" @click="${this.closeModal}">&times;</span>
            <img src="${this.selectedCharacter.image}" alt="${this.selectedCharacter.name}">
            <h2>${this.selectedCharacter.name}</h2>
            <p><b>Status:</b> ${this.selectedCharacter.status}</p>
            <p><b>Especie:</b> ${this.selectedCharacter.species}</p>
            <p><b>Género:</b> ${this.selectedCharacter.gender}</p>
            <p><b>Origen:</b> ${this.selectedCharacter.origin?.name}</p>
            <p><b>Ubicación actual:</b> ${this.selectedCharacter.location?.name}</p>
            <p><b>Aparece en:</b> ${this.selectedCharacter.episode?.length} episodios</p>
          </div>
        </div>
      ` : ''}
    `;
  }
}

customElements.define("home-page", HomePage);
