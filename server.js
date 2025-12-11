const express = require('express');
const { ANIME } = require('@consumet/extensions');
const app = express();
const port = 3001; // Port 3000 is forbidden

const animeProvider = new ANIME.AnimePahe();

app.set('view engine', 'ejs');
app.use(express.static('public'));

app.get('/', async (req, res) => {
    try {
        console.log("Fetching recent episodes from AnimePahe...");
        const data = await animeProvider.fetchRecentEpisodes();
        res.render('index', { 
            animeList: data.results,
            hasNextPage: data.hasNextPage,
            currentPage: data.currentPage
        });
    } catch (err) {
        console.error("Error fetching data:", err);
        res.status(500).send("Error fetching anime data: " + err.message);
    }
});

app.listen(port, () => {
    console.log(`[Animelist] Server running on http://localhost:${port}`);
});