import express from 'express';
import { ANIME } from '@consumet/extensions';

const app = express();
const port = 3000;

// USER REQUEST: Use Animepahe
// Switching provider to Animepahe as requested.
const animeProvider = new ANIME.Animepahe();

app.get('/', async (req, res) => {
    try {
        console.log("Fetching data from Animepahe...");
        // Animepahe usually uses fetchRecentEpisodes, but structure might vary.
        const data = await animeProvider.fetchRecentEpisodes();
        console.log("Data fetched successfully.");

        let html = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Amelia Anime List (Animepahe)</title>
            <style>
                body { background-color: #0d1117; color: #c9d1d9; font-family: 'Courier New', Courier, monospace; padding: 20px; }
                h1 { color: #58a6ff; }
                .anime-item { border-bottom: 1px solid #30363d; padding: 10px 0; display: flex; align-items: center; }
                .anime-item img { width: 100px; height: auto; margin-right: 20px; border-radius: 5px; }
                .anime-title { font-weight: bold; font-size: 1.2em; color: #d2a8ff; }
                .anime-ep { color: #79c0ff; }
                a { text-decoration: none; }
                a:hover .anime-title { text-decoration: underline; }
                .metadata { font-size: 0.8em; color: #8b949e; }
            </style>
        </head>
        <body>
            <h1>> ./fetch_animepahe.sh</h1>
            <div class="metadata">Provider: Animepahe | Status: 200 OK</div>
            <br>
            <div id="list">
        `;

        if (data && data.results && data.results.length > 0) {
             data.results.forEach(anime => {
                // Robust title handling
                let title = 'Unknown Title';
                if (typeof anime.title === 'string') title = anime.title;
                else if (typeof anime.title === 'object') title = anime.title.english || anime.title.romaji || anime.title.userPreferred || 'Unknown';

                // Robust image handling
                const image = anime.image || anime.cover || 'https://via.placeholder.com/100?text=No+Image';
                
                // Robust episode handling
                const ep = anime.episodeNumber || anime.episode || '?';
                
                // Robust URL handling
                const url = anime.url || '#';

                html += `
                <div class="anime-item">
                    <img src="${image}" alt="${title}">
                    <div>
                        <a href="${url}" target="_blank"><div class="anime-title">${title}</div></a>
                        <div class="anime-ep">Episode: ${ep}</div>
                    </div>
                </div>
                `;
            });
        } else {
             html += `<p style="color: #ff7b72;">> Warning: No results returned from API.</p>`;
             html += `<div style="background: #161b22; padding: 10px; border-radius: 5px;"><pre>${JSON.stringify(data, null, 2)}</pre></div>`;
        }

        html += `
            </div>
            <p>> _</p>
        </body>
        </html>
        `;

        res.send(html);
    } catch (err) {
        console.error(err);
        res.status(500).send(`
            <h1 style="color: #ff7b72;">> System Error (500)</h1>
            <pre style="color: #c9d1d9;">${err.message}</pre>
            <pre style="color: #8b949e;">${err.stack}</pre>
        `);
    }
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
