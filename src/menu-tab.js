export default function createMenuTab(container) {
    console.log('Menu Tab')

    const menuPage = document.createElement('div');
    menuPage.classList.add('menu-page');

    const heading = document.createElement('h1');
    heading.textContent = 'Our Menu';

    menuPage.appendChild(heading);

    container.appendChild(menuPage);
}