import { Component } from '../core/Component';

export class List extends Component {
  setup() {
    this.$rootElement = document.createElement('div');
    this.$rootElement.className = 'donates-container';

    const $donatesContainer = document.createElement('div');
    $donatesContainer.className = 'donates-container';

    const $donatesTitle = document.createElement('h2');
    $donatesTitle.className = 'donates-container__title';
    $donatesTitle.textContent = 'Список донатов';

    this.$listContainer = document.createElement('div');
    this.$listContainer.className = 'donates-container__donates';

    this.$rootElement.append($donatesTitle, this.$listContainer);
    console.log(this.$rootElement);
  }

  addItem(item) {
    this.$listContainer.appendChild(item.$rootElement);
  }
}
