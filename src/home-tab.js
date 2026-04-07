import './home-tab.css';
import foodTable from './images/food-table.jpg';

export default function createHomeTab(container) {
    console.log('Home Tab')

    const homePage = document.createElement('div');
    homePage.classList.add('home-page');

    const headingDiv = document.createElement('div');
    headingDiv.classList.add('heading-div');
    const heading = document.createElement('h1');
    heading.id = 'heading';
    heading.textContent = 'Welcome to the Restorrent.';
    headingDiv.appendChild(heading);

    const subtextDiv = document.createElement('div');
    subtextDiv.classList.add('subtext-div');
    const subtext = document.createElement('h2');
    subtext.id = 'sub-text';
    subtext.textContent = `We specialize in serving food in bulk amounts
    and increadibly quick, like torrent.`;
    subtextDiv.appendChild(subtext);

    const imageDiv = document.createElement('div');
    imageDiv.classList.add('image-div');
    const image = document.createElement('img');
    image.id = 'main-image';
    image.src = foodTable;
    const attribution = document.createElement('span');
    attribution.classList.add('attribution');
    const attributedPersonLink = document.createElement('a');
    attributedPersonLink.textContent = 'Rumman Amin';
    attributedPersonLink.href = 'https://unsplash.com/@rumanamin?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText';
    const attributedSiteLink = document.createElement('a');
    attributedSiteLink.textContent = 'Unsplash';
    attributedSiteLink.href = 'https://unsplash.com/photos/assorted-type-foods-nKs-oXRGGEg?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText';
    attribution.append('Photo by ', attributedPersonLink, ' on ', attributedSiteLink);

    imageDiv.appendChild(image);
    imageDiv.appendChild(attribution);

    homePage.appendChild(headingDiv);
    homePage.appendChild(subtextDiv);
    homePage.appendChild(imageDiv);

    container.appendChild(homePage);
}