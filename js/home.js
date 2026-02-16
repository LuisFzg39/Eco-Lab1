const app = document.getElementById('app');
const API_URL = 'https://api.jikan.moe/v4/top/anime';

document.addEventListener('DOMContentLoaded', getTopAnime);

async function getTopAnime() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`HTTP Error! status: ${response.status}`);
        }

        const data = await response.json();
        renderAnimeList(data.data);
    } catch (error) {
        showError(error.message);
        console.error("Failed to fetch anime:", error);
    }
}

function renderAnimeList(animeList) {
    app.innerHTML = '';

    if (!animeList || animeList.length === 0) {
        app.innerHTML = '<p class="error">No anime found.</p>';
        return;
    }

    animeList.forEach(anime => {
        const card = document.createElement('div');
        card.className = 'anime-card';

        const title = anime.title || 'Unknown Title';
        const image = anime.images?.jpg?.large_image_url || anime.images?.jpg?.image_url || 'placeholder.jpg';
        const synopsis = anime.synopsis ? truncateText(anime.synopsis, 100) : 'No synopsis available.';
        const id = anime.mal_id;

        card.innerHTML = `
            <img src="${image}" alt="${title}" class="anime-image" loading="lazy">
            <div class="anime-content">
                <h3 class="anime-title">${title}</h3>
                <p class="anime-synopsis">${synopsis}</p>
                <button class="btn-read-more" onclick="window.location.href='details.html?id=${id}'">
                    Read More
                </button>
            </div>
        `;

        app.appendChild(card);
    });
}



function showError(message) {
    app.innerHTML = `
        <div class="error">
            <h2>Oops! Something went wrong.</h2>
            <p>${message}</p>
            <button class="btn-read-more" onclick="getTopAnime()" style="margin-top: 1rem;">Try Again</button>
        </div>
    `;
}

function truncateText(text, limit) {
    if (text.length <= limit) return text;
    return text.substring(0, limit) + '...';
}
