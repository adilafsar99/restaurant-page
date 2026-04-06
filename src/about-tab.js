export default function createAboutTab(container) {
    console.log('About Tab')

    const aboutPage = document.createElement('div');
    aboutPage.classList.add('about-page');

    const heading = document.createElement('h1');
    heading.textContent = 'About Us';

    aboutPage.appendChild(heading)

    container.appendChild(aboutPage)
}