CREATE DATABASE moviesdb;

USE moviesdb;

CREATE TABLE movies (
    id CHAR(36) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    year INT NOT NULL,
    director VARCHAR(255) NOT NULL,
    duration INT NOT NULL,
    poster TEXT,
    rate DECIMAL(3,1)
);

CREATE TABLE genres (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL
);

CREATE TABLE movie_genres (
    movie_id CHAR(36),
    genre_id INT,
    PRIMARY KEY (movie_id, genre_id),
    FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE,
    FOREIGN KEY (genre_id) REFERENCES genres(id) ON DELETE CASCADE
);


INSERT INTO genres(NAME)
VALUES('Drama');

INSERT INTO movies(id, title, year, director, duration, poster, rate)
VALUES('dcdd0fad-a94c-4810-8acc-5f108d3b18c3', 'AAA', 2025, 'AAAAAAA', 123, 'askdnoasndoasndoasid', 9.12);

INSERT INTO movie_genres(movie_id, genre_id)
VALUES('dcdd0fad-a94c-4810-8acc-5f108d3b18c3', 1)