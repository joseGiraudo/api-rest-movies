import mysql from 'mysql2/promise';
import { uuid } from 'zod';

const config = {
    host: 'localhost',
    user: 'root',
    port: 3306,
    password: 'root1234',
    database: 'moviesdb'
}

const connection = await mysql.createConnection(config);


export class MovieModel {

    static async getAll({ genre }) {
        let query = `
            SELECT m.* 
            FROM movies m
            JOIN movie_genres mg ON m.id = mg.movie_id
            JOIN genres g ON mg.genre_id = g.id
        `;

        if (genre) {
            query += ' WHERE LOWER(g.name) = LOWER(?)';
        }

        const [movies] = await connection.query(query, [genre]);
        return movies;
    }

    static async getById({ id }) {
        let query = `
            SELECT * 
            FROM movies
            WHERE id = (?)
        `;
        const [movies] = await connection.query(query, [id]);
        return movies;        
    }

    static async create({ movie }) {
        const id = new uuid();
        console.log("id: ", id);
        const { title, year, director, duration, poster, rate } = movie;
        let query = `
            INSERT INTO movies(id, title, year, director, duration, poster, rate)
            VALUES(?, ?, ?, ?, ?, ?, ?)
        `;
        const [movieSaved] = await connection.query(query, [id, title, year, director, duration, poster, rate]);
        return movieSaved;        
    }

    static async delete({ id }) {
        
        
    }

    static async update({ id,  movie }) {
        
          
    }
}