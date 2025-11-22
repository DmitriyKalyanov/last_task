import { Component } from '../core/Component';
import moment from 'moment';
export class ListItem extends Component {
  setup(props) {
    this.state = {
      id: Date.now(),
      date: moment(new Date()).format('DD/MM/YYYY HH:mm:ss'),
      amount: props.amount,
    };

    // const dateFormat = this.state.date.moment().subtract(10, 'days').calendar();

    this.$rootElement = document.createElement('div');
    this.$rootElement.className = 'donate-item';

    const $donateItem = document.createElement('div');
    $donateItem.className = 'donate-item';
    $donateItem.textContent = `${this.state.date} - $${this.state.amount}`;

    const $deleteButton = document.createElement('button');
    $deleteButton.className = '.donate-item .delete-button';
    $deleteButton.textContent = 'Удалить';

    this.$rootElement.append($donateItem, $deleteButton);
  }
}
