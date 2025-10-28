//Estamos creando un Web Component
// Crear un clase que tiene todos los elementos HTML
class DevJobsAvatar extends HTMLElement {
  constructor() {
    //llama al constructor de HTMLElement
    super();
    this.attachShadow({mode: 'open'});
  }

  createUrl(service, username) {
    return `https://unavatar.io/${service}/${username}`
  }

  render() {
    const service = this.getAttribute('service') ?? 'github';
    const username = this.getAttribute('username') ?? 'ericksebas18';
    const size = this.getAttribute('size') ?? '40';

    const url = this.createUrl(service, username);

    this.shadowRoot.innerHTML = `
    <img
      src= "${url}"
      alt="Avatar de ${username}"
      class="avatar"
      style = "width: ${size}px; height: ${size}px; border-radius: 9999px"
    />
  `
  }
  connectedCallback(){
    this.render()
  }
}

customElements.define('devjobs-avatar', DevJobsAvatar)
