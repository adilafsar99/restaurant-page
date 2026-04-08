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
        const tab = event.target.textContent;
        this.content.innerHTML = '';
        switch (tab) {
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
createHomeTab(ui.content);