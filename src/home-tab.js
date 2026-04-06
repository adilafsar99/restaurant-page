export default function createHomeTab(container) {
    console.log('Home Tab')

    const homePage = document.createElement('div');
    homePage.classList.add('homepage');

    const heading = document.createElement('h1');
    heading.textContent = 'Dyanamic Restaurant';

    homePage.appendChild(heading)

    container.appendChild(homePage)
}