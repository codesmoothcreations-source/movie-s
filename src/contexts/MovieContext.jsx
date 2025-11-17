import { createContext, useState, useContext, useEffect, } from "react";

const MovieContext = createContext()

// eslint-disable-next-line react-refresh/only-export-components
export const useMovieContext = () => useContext(MovieContext)

export const MovieProvider = ({children}) => {
    const [Favorites, setFavorites] = useState([])

    useEffect(() => {
        const storedFavs = localStorage.getItem("favorites")

        if (storedFavs) setFavorites(JSON.parse(storedFavs))
    }, [])

    useEffect(() => {
        localStorage.setItem("favorites", JSON.stringify(Favorites))
    }, [Favorites])

    const addFavorite = (movie) => {
        setFavorites((prevFavs) => [...prevFavs, movie])
    }

    const removeFavorite = (movieId) => {
        setFavorites((prevFavs) => prevFavs.filter((movie) => movie.id !== movieId) )
    }

    const isFavorite = (movieId) => {
        return Favorites.some((movie) => movie.id === movieId)
    }

    const value = {
        Favorites,
        addFavorite,
        removeFavorite,
        isFavorite,
    }

    return <MovieContext.Provider value={value}>
        {children}
    </MovieContext.Provider>
}