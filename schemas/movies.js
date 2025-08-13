import z from 'zod'

const movieSchema = z.object({
    title: z.string({
        invalid_type_error: 'Movie title must be a string',
        required_error: 'Movie title is required'
    }),
    year: z.number().int().min(1850).max(2030),
    director: z.string({
        invalid_type_error: 'Movie director must be a string',
        required_error: 'Movie director is required'
    }),
    duration: z.number().int().positive(),
    poster: z.url(),
    genre: z.array(
        z.enum(['Action', 'Adventure', 'Comedy', 'Crime', 'Drama', 'Fantasy', 'Horror', 'Thriller', 'Sci-Fi'])
    ),
    rate: z.number().min(0).max(10)
})

export function validateMovie(obj) {
    return movieSchema.safeParse(obj);
}

export function validatePartialMovie (obj) {
    // el aprtial hace todas las propiedades opcionales
    return movieSchema.partial().safeParse(obj)
}