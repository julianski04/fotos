'use strict';

export default async function fetchPhotos () {
  const res = await fetch('/fotos/imgs.json');
  const data = await res.json();
  return Array.isArray(data) ? data : [];
}
