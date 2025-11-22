import { Component } from '../core/Component';

export class Form extends Component {
  setup(props) {
    this.state = {
      amount: '',
    };
    this.$rootElement = document.createElement('form');
    this.$rootElement.className = 'donate-form';

    const $donateFormLabel = document.createElement('label');
    $donateFormLabel.className = 'donate-form__input-label';
    $donateFormLabel.textContent = 'Введите сумму в $';

    this.$input = document.createElement('input');
    this.$input.className = 'donate-form__donate-input';
    this.$input.name = 'amount';
    this.$input.type = 'number';
    this.$input.max = 100;
    this.$input.min = 0;
    this.$input.required = true;
    $donateFormLabel.append(this.$input);

    this.$button = document.createElement('button');
    this.$button.type = 'submit';
    this.$button.className = 'donate-form__submit-button';
    this.$button.textContent = 'Задонатить';
    this.$rootElement.append($donateFormLabel, this.$button);

    this.$input.addEventListener('input', this.handleInput.bind(this));
    this.$rootElement.addEventListener('submit', this.handleSubmit.bind(this));
  }

  get isValide() {
    const numberValue = Number(this.state.amount);
    if (numberValue >= 1 && numberValue <= 100) {
      return true;
    } else {
      return false;
    }
  }

  handleInput(event) {
    this.state.amount = event.target.value;
    if (this.isValide !== false) {
      this.$button.classList.add('.donate-form__submit-button:disabled');
      this.$button.removeAttribute('disabled');
    } else {
      this.$button.setAttribute('disabled', false);
    }
  }

  handleSubmit(event) {
    event.preventDefault();
    if (this.isValide) {
      this.props.onSubmit(Number(this.state.amount));
      this.state.amount = '';
      this.$input.value = '';
    }
  }
}
