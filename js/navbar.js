'use strict';

const photoBody = document.querySelector('#photo_body');
const navBar = document.querySelector('#nav_bar');
const labels = ['All', 'B/W', 'Color'];
let currentActiveLabel = null;

init();

async function init () {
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
        const home = new URL('../', import.meta.url);
        home.searchParams.set('label', label);
        window.location.href = home.href;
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
  about.href = new URL('../about.html', import.meta.url).href;
  about.classList.add('label');
  about.innerHTML = '<h1>About</h1>';
  navBar.appendChild(about);
  if (isAboutPage) {
    setActiveLabel(about);
  }
}

function setActiveLabel (element) {
  if (currentActiveLabel) {
    currentActiveLabel.classList.remove('active');
  }
  currentActiveLabel = element;
  currentActiveLabel.classList.add('active');
}
