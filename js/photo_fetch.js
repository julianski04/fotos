'use strict';

export default async function fetchPhotos () {
  const res = await fetch('../imgs.json');
  const data = await res.json();
  return Array.isArray(data) ? data : [];
}
