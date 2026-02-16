const app = document.getElementById('detail-app');
const API_BASE_URL = 'https://api.jikan.moe/v4/anime/';

document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const animeId = urlParams.get('id');

    if (animeId) {
        getAnimeDetails(animeId);
    } else {
        showError('No anime ID provided.');
    }
});

async function getAnimeDetails(id) {
    try {
        const response = await fetch(`${API_BASE_URL}${id}`);

        if (!response.ok) {
            if (response.status === 404) {
                showError('Anime not found.');
                return;
            }
            throw new Error(`HTTP Error! status: ${response.status}`);
        }

        const data = await response.json();
        renderAnimeDetails(data.data);
    } catch (error) {
        showError(error.message);
        console.error("Failed to fetch anime details:", error);
    }
}

function renderAnimeDetails(anime) {
    app.innerHTML = '';

    const title = anime.title || 'Unknown Title';
    const image = anime.images?.jpg?.large_image_url || anime.images?.jpg?.image_url || 'placeholder.jpg';
    const synopsis = anime.synopsis || 'No synopsis available.';
    const airedFrom = anime.aired?.from ? new Date(anime.aired.from).toLocaleDateString() : 'Unknown';
    const airedTo = anime.aired?.to ? new Date(anime.aired.to).toLocaleDateString() : 'Unknown';
    const titles = anime.titles ? anime.titles.map(t => t.title).join(', ') : 'None';

    app.innerHTML = `
        <div class="detail-container">
            <img src="${image}" alt="${title}" class="detail-image">
            <div class="detail-content">
                <h1 class="detail-title">${title}</h1>
                
                <div class="detail-meta">
                    <div class="meta-item">
                        <strong>Aired From</strong>
                        ${airedFrom}
                    </div>
                    <div class="meta-item">
                        <strong>Aired To</strong>
                        ${airedTo}
                    </div>
                </div>

                <div class="synopsis-full">
                    <strong>Synopsis:</strong>
                    <p>${synopsis}</p>
                </div>

                <div class="meta-item">
                    <strong>Alternative Titles:</strong>
                    <p>${titles}</p>
                </div>
            </div>
        </div>
    `;
}



function showError(message) {
    app.innerHTML = `
        <div class="error">
            <h2>Error</h2>
            <p>${message}</p>
            <a href="index.html" class="btn-read-more" style="margin-top: 1rem; text-decoration: none;">Go Back Home</a>
        </div>
    `;
}
