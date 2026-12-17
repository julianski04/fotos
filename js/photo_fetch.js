'use strict';

export default async function fetchPhotos () {
  const res = await fetch(new URL('../imgs.json', import.meta.url));
  const data = await res.json();
  return Array.isArray(data) ? data : [];
}
