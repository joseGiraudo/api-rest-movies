import express, { json } from 'express';
import { createMovieRouter } from './routes/movies.js';
import { corsMiddleware } from './middlewares/cors.js';
import { MovieModel } from './models/mysql/movie.js';

const app = express();

app.use(json());
app.use(corsMiddleware())

app.disable('x-powered-by'); // Disable the 'X-Powered-By' header for security reasons


app.get('/', (req, res) => {
    res.json({ message: 'hola mundo' })
})

app.get('/hola', (req, res) => {
    res.json({ message: 'hola cabeza' })
})

// inyeccion de dependencias
app.use('/movies', createMovieRouter({ movieModel: MovieModel}));



const PORT = process.env.PORT ?? 1234;

app.listen(PORT, () => {
    console.log(`server listening on port ${PORT}`);
})