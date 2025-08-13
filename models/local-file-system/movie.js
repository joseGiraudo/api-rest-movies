import movies from '../../movies.json' with { type: 'json' };
import { randomUUID } from 'node:crypto';

export class MovieModel {

    static async getAll({ genre }) {
        if(genre) {
            return movies.filter(
                movie => movie.genre.some(g => g.toLocaleLowerCase() === genre.toLocaleLowerCase())
            )
        }
        return movies
    }

    static async getById({ id }) {
        return movies.find(movie => movie.id === id)
    }

    static async create({ movie }) {
        const newMovie = {
            id: randomUUID(),
            ...movie 
        }    
        movies.push(newMovie)    
        
        return newMovie;
    }

    static async delete({ id }) {
        const movieIndex = movies.findIndex(movie => movie.id === id)
    
        if (movieIndex === -1) {
            return false
        }
        
        movies.splice(movieIndex, 1)
        return true
    }

    static async update({ id,  movie }) {
        const movieIndex = movies.findIndex(movie => movie.id === id)
    
        if (movieIndex === -1) {
            return false
        }
        
        const updateMovie = {
            ...movies[movieIndex],
            ...result.data
        }    
        movies[movieIndex] = updateMovie
        return updateMovie    
    }
}