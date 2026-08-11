import MovieCard from "../components/MovieCard"
import { useState, useEffect } from "react"
import { searchMovie, getPopularMovie } from "../services/api";
import "../css/Home.css"

function Home() {

    const [searchQuery, setSearchQuery] = useState("");
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadPopularMovies = async () => {
            try {
                const PopularMovie = await getPopularMovie();
                setMovies(PopularMovie);
            } catch (err) {
                setError("Failed to load movies"),
                    console.log(err);
            }
            finally {
                setLoading(false)
            }
        }

        loadPopularMovies();
    }, [])

    const handleSearch = async (e) => {
        e.preventDefault();
        
        if(!searchQuery.trim()) return;
        if(loading) return

        setLoading(true);

        try{
            const searchResult = await searchMovie(searchQuery);
            setMovies(searchResult);
            setError(null);
        }catch (err) {
            setError("Failed to search movie...");
            console.log(err);
        }
        finally{
            setLoading(false);
        }      
    }

    return (

        <div className="home">

            <form onSubmit={handleSearch} className="search-form">
                <input type="text" placeholder="search for movies..." className="search-input" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value.toLowerCase())}></input>
                <button type="submit" className="search-button">Search</button>
            </form>

            {error && <div className="error-message">{error}</div>}

            {loading ? (<div className="loading">Loading...</div>) : (<div className="movies-grid">
                {movies.map(movie => (<MovieCard movie={movie} key={movie.id} />))}
            </div>)}

        </div>
    )
}


export default Home;