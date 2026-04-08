import './template.css';
import '@fortawesome/fontawesome-free/css/all.css';

import createHomeTab from "./home-tab.js";
import createMenuTab from "./menu-tab.js";
import createOrderTab from "./order-tab.js";

class UI {
    constructor() {
        this.init();
        this.bindEvents();
    }

    init() {
        this.tabButtons = document.querySelectorAll('.tab-button');
        this.content = document.querySelector('.content');
    }

    bindEvents() {
        const tabArray = Array.from(this.tabButtons)
        tabArray.forEach(tabButton => tabButton.addEventListener('click', this.createTab));
    }

    createTab = (event) => {
        const tab = event.target;
        const tabText = tab.textContent;
        this.tabButtons.forEach(tabButton => tabButton.classList.remove('selected-tab'));
        tab.classList.add('selected-tab');
        this.content.innerHTML = '';
        switch (tabText) {
            case 'Home':
                createHomeTab(this.content);
                break;
            case 'Menu':
                createMenuTab(this.content);
                break;
            case 'Order':
                createOrderTab(this.content);
                break;
        }
    }
}

const ui = new UI();
ui.tabButtons[0].classList.add('selected-tab');
createHomeTab(ui.content);