const API_Key = "51c0f1ed9a1f0103dff5b3f9e7a31465";
const Base_URL = "https://api.themoviedb.org/3"


export const getPopularMovie = async () => {
    const response = await fetch(`${Base_URL}/movie/popular?api_key=${API_Key}`);
    const data = await response.json();
    return data.results;
};

export const searchMovie = async (query) => {
    const response = await fetch(`${Base_URL}/search/movie?api_key=${API_Key}&query=${encodeURIComponent(query)}`);
    const data = await response.json();
    return data.results;
};

