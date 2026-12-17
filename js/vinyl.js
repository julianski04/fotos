const username = 'Jombo04';
const token = 'BZezVyMuElLNoKMTFdHdToHLrYIdqcYNnjgniQAz';
const container = document.getElementById('collection');
const dialog = document.getElementById('dialog');
const info = document.getElementById('info');
const close = document.getElementById('close');
const cover = document.getElementById('cover');
const info_text = document.getElementById('info_text');
const background = document.getElementById('background');

dialog.addEventListener('click', (e) => {
  if (e.target === dialog) {
    // dialog.classList.add('hidden')
    background.classList.add('hidden');
  }
})

async function loadCollection() {
  let page = 1;
  let totalPages = 1;

  while (page <= totalPages) {
    const url = `https://api.discogs.com/users/${username}/collection/folders/0/releases?page=${page}&per_page=50`;

    const response = await fetch(url, {
      headers: {
        'Authorization': `Discogs token=${token}`,
        'User-Agent': 'MyDiscogsApp/1.0'
      }
    });

    const data = await response.json();

    totalPages = data.pagination.pages;

    data.releases.forEach(item => {
      const release = item.basic_information;

      const card = document.createElement('div');
      card.className = 'card';

      card.innerHTML = `
        <img src='${release.cover_image}' alt='${release.title}'>
      `;

      card.addEventListener('click', () => {
        cover.innerHTML = `
          <img style='width: inherit' src='${release.cover_image}' alt='${release.title}'>
        `;
        info_text.innerHTML = `
          <h2>${release.title}</h2>
            <p>${release.artists[0].name}</p>
            <p>${release.year}</p>
        `;
        // dialog.classList.remove('hidden');
        background.classList.remove('hidden');
      });

      container.appendChild(card);
    });
    page++;
  }
}

loadCollection();