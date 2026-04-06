import './template.css';
import '@fortawesome/fontawesome-free/css/all.css';

import createHomeTab from "./home-tab.js";
import createMenuTab from "./menu-tab.js";
import createAboutTab from "./about-tab.js";

class UI {
    constructor() {
        this.init();
        this.bindEvents();
    }

    init() {
        this.homeButton = document.querySelector('#home-button'),
        this.menuButton = document.querySelector('#menu-button'),
        this.aboutButton = document.querySelector('#about-button');
    }

    bindEvents() {
        this.homeButton.addEventListener('click', createHomeTab);
        this.menuButton.addEventListener('click', createMenuTab);
        this.aboutButton.addEventListener('click', createAboutTab);
    }
}

const ui = new UI();