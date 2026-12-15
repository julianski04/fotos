'use strict';

import fetchPhotos from './photo_fetch.js';

let allPhotos = [];

const photoBody = document.querySelector('#photo_body');
const navBar = document.querySelector('#nav_bar');
const labels = ['All', 'B/W', 'Color'];
let currentActiveLabel = null;

init();

async function init () {
  allPhotos = await fetchPhotos();
  await loadLabels();
}

async function loadLabels () {
  const requestedLabel = new URLSearchParams(location.search).get('label');
  const selectedLabel = labels.includes(requestedLabel) ? requestedLabel : 'All';
  const isAboutPage = location.pathname.endsWith('/about.html');
  for (const label of labels) {
    const navigator = document.createElement('div');
    navigator.innerHTML = `
    <h1>${label}</h1>
    `;
    navigator.classList.add('label');

    if (!isAboutPage && label === selectedLabel) {
      setActiveLabel(navigator);
    }

    navigator.addEventListener('click', async () => {
      if (!photoBody) {
        window.location.href = `/?label=${encodeURIComponent(label)}`;
        return;
      }
      setActiveLabel(navigator);
      document.dispatchEvent(
        new CustomEvent('photo-filter', { detail: label })
      );
    });
    navBar.appendChild(navigator);
  }
  const about = document.createElement('a');
  about.href = '/about.html';
  about.classList.add('label');
  about.innerHTML = '<h1>About</h1>';
  navBar.appendChild(about);
  if (isAboutPage) {
    setActiveLabel(about);
  }
}

async function getLabels () {
  const allLabels = allPhotos.flatMap(photo =>
    Array.isArray(photo.labels) ? photo.labels : []);
  const uniqueLabels = new Set(['All']);

  for (const rawLabel of allLabels) {
    const clean = rawLabel.charAt(0).toUpperCase() + rawLabel.slice(1);
    if (clean) uniqueLabels.add(clean);
  }
  return Array.from(uniqueLabels).sort((a, b) => {
    if (a === 'All') return -1;
    if (b === 'All') return 1;
    return a.localeCompare(b, 'de');
  });
}

function setActiveLabel (element) {
  if (currentActiveLabel) {
    currentActiveLabel.classList.remove('active');
  }
  currentActiveLabel = element;
  currentActiveLabel.classList.add('active');
}
