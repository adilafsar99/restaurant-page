import './menu-tab.css';
import smokeyPizza from './images/smokey-bbq-beef-pizza.jpg';
import yellowCrepes from './images/yellow-cloud-crepes.jpg';
import chickenKaraage from './images/chicken-karaage-rice-bowl.jpg';
import tuttiFruttiShake from './images/tutti-frutti-shake.jpg';
import menchiKatsu from './images/menchi-katsu-japanese-curry.jpg';
import tuscanChicken from './images/tuscan-chicken.jpg';

const menuItems = [
    {
        image: smokeyPizza,
        title: 'Smokey BBQ Beef Pizza',
    },
    {
        image: yellowCrepes,
        title: 'Yellow Cloud Crepes',
    }, {
        image: chickenKaraage,
        title: 'Chicken Karaage Rice Bowl',
    }, {
        image: tuttiFruttiShake,
        title: 'Tutti Frutti Shake',
    }, {
        image: menchiKatsu,
        title: 'Menchi Katsu Japanese Curry',
    }, {
        image: tuscanChicken,
        title: 'Tuscan Chicken',
    },
]

export default function createMenuTab(container) {
    console.log('Menu Tab')

    const menuPage = document.createElement('div');
    menuPage.classList.add('menu-page');

    const headingDiv = document.createElement('div');
    headingDiv.classList.add('heading-div');
    const heading = document.createElement('h1');
    heading.textContent = 'Our Menu';
    headingDiv.appendChild(heading);

    const menuDiv = document.createElement('div');
    menuDiv.classList.add('menu-div');
    menuItems.forEach(menuItem => {
        const menuCard = document.createElement('div');
        menuCard.classList.add('menu-card');
        const cardImageDiv = document.createElement('div');
        cardImageDiv.classList.add('card-image-div');
        const cardImage = document.createElement('img');
        cardImage.classList.add('card-image');
        cardImage.src = menuItem.image;
        const cardTitleDiv = document.createElement('div');
        cardTitleDiv.classList.add('card-title-div');
        const cardTitle = document.createElement('p');
        cardTitle.classList.add('card-title');
        cardTitle.textContent = menuItem.title;
        cardImageDiv.appendChild(cardImage);
        cardTitleDiv.appendChild(cardTitle);
        menuCard.append(cardImageDiv, cardTitleDiv);
        menuDiv.appendChild(menuCard);
    })

    menuPage.append(headingDiv, menuDiv);

    container.appendChild(menuPage);
}