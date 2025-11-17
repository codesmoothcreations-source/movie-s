const API_KEY = '36e28e38';
const BASE_URL = 'https://www.omdbapi.com/';

// 🔹 Fetch popular or trending movies
// OMDb doesn’t have a direct “Most Popular” endpoint like IMDb,
// so we can use a few predefined titles or common keywords.
export const popularMovies = async () => {
    const popularTitles = [
        'Mission: Impossible - The Final Reckoning',
        'A Minecraft Movie',
        'Lilo & Stitch',
        'Superman',
        'Jurassic World: Rebirth',
        'How to Train Your Dragon',
        'Captain America: Brave New World',
        'Sinners',
        'The Fantastic Four: First Steps',
        'Thunderbolts*',
        'Blue Moon',
        'Die, My Love',
        'Sentimental Value',
        'The Strangers: Case',
        'Wake Up Dead Man: A Knives Out Mystery',
        'Avatar: Fire & Ash',
        'Mickey 17',
        'The Ballad of a Small Player',
        'The Choral',
        'Five Nights at Freddy’s 2',
        'Inception',
        'The Godfather',
        'The Godfather: Part II',
        'Spirited Away',
        'Parasite',
        'La La Land'
    ];

    const results = [];

    for (const title of popularTitles) {
        const res = await fetch(`${BASE_URL}?t=${encodeURIComponent(title)}&apikey=${API_KEY}`);
        const data = await res.json();
        if (data && data.Response !== 'False') results.push(data);
    }
    console.log(results);
    return results;
};

// 🔹 Search movies by keyword
export const searchMovies = async (query) => {
    if (!query || !query.trim()) return [];

    const encoded = encodeURIComponent(query.trim());
    const response = await fetch(`${BASE_URL}?s=${encoded}&apikey=${API_KEY}`);
    const data = await response.json();

    // OMDb returns data.Search instead of data.results
    return data.Search || [];
};
