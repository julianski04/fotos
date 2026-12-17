'use strict';
import fetchPhotos from './photo_fetch.js';

const wall = document.querySelector('#photo_body');

let allPhotos = [];
let imgList = [];

const photosReady = init();

document.addEventListener('photo-filter', async (event) => {
  if (!wall) return;
  await photosReady;
  await loadPhotos(event.detail);
});

async function init () {
  allPhotos = await fetchPhotos();
  console.log(allPhotos);
  const label = new URLSearchParams(location.search).get('label') || 'All';
  await loadPhotos(label);
}

async function loadPhotos (label = 'All') {
  imgList = await getPhotos(label);
  imgList = shuffleArray(imgList);
  if (imgList.length <= 0) {
    wall.innerHTML = '';
    console.log('NO PHOTOS TO LOAD');
    return null;
  }
  console.log('loading photos');
  const fragment = document.createDocumentFragment();
  for (const item of imgList) {
    const imgWrap = document.createElement('div');
    const img = document.createElement('img');
    img.src = new URL(`../${item.path}`, import.meta.url).href;
    img.alt = item.alt || '';
    img.loading = 'eager';
    img.decoding = 'async';

    imgWrap.appendChild(img);
    fragment.appendChild(imgWrap);
  }

  wall.innerHTML = '';
  wall.appendChild(fragment);
}

async function getPhotos (label) {
  let photos = [];
  if (!label || label === 'All') {
    photos = [...allPhotos];
    console.log('getting all photos');
  } else {
    photos = allPhotos.filter(p => Array.isArray(p.labels) &&
    p.labels.includes(label));
  }
  return photos;
}

function shuffleArray (items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
