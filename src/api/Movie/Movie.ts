import { z } from "zod";
import { validateResponse } from "@/api/validateResponse";
import { MovieSchema, type Movie } from "./types";

const URL = "https://cinemaguide.skillbox.cc"

export async function fetchRandomMovie(): Promise<Movie> {
  return await fetch(`${URL}/movie/random`)
    .then(validateResponse)
    .then((response) => response.json())
    .then((data) => MovieSchema.parse(data))
}

export async function fetchTopMovies(): Promise<Movie[]> {
  return await fetch(`${URL}/movie/top10`)
    .then(validateResponse)
    .then((response) => response.json())
    .then((data) => z.array(MovieSchema).parse(data))
}

export async function fetchMovieById(id: number | string): Promise<Movie> {
  return await fetch(`${URL}/movie/${id}`)
    .then(validateResponse)
    .then((response) => response.json())
    .then((data) => MovieSchema.parse(data))
}

export async function fetchMovieByGenre(genre: string, count: number = 1): Promise<Movie[]> {
  return await fetch(`${URL}/movie/?genre=${genre}&count=${count}`)
    .then(validateResponse)
    .then((response) => response.json())
    .then((data) => z.array(MovieSchema).parse(data))
}

export async function fetchGenres(): Promise<string[]> {
  return await fetch(`${URL}/movie/genres`)
    .then(validateResponse)
    .then((response) => response.json())
    .then((data) => z.array(z.string()).parse(data))
}

export async function fetchSearchMovies(query: string, signal?: AbortSignal): Promise<Movie[]> {
  if (!query.trim()) return [];
  return await fetch(`${URL}/movie/?title=${encodeURIComponent(query.trim())}`, { signal })
    .then(validateResponse)
    .then((response) => response.json())
    .then((data) => z.array(MovieSchema).parse(data))
    .catch((error) => {
      if (error.name === "AbortError") {
        return [];
      }
      console.error("Search error:", error);
      throw error;
    });
}

export async function fetchRandomMovieByGenre(genre: string): Promise<Movie> {
  const movies = await fetch(`${URL}/movie/?genre=${genre}`)
    .then(validateResponse)
    .then((response) => response.json())
    .then((data) => z.array(MovieSchema).parse(data));

  const moviesWithBackdrop = movies.filter(movie => movie.backdropUrl);

  if (moviesWithBackdrop.length === 0) {
    throw new Error(`Не удалось найти фильм с обложкой для жанра "${genre}"`);
  }
  return moviesWithBackdrop[Math.floor(Math.random() * moviesWithBackdrop.length)];
}

export async function addFavoriteMovie(movieId: string): Promise<void> {
  return await fetch(`${URL}/favorites`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ id: movieId }),
    credentials: "include",
  })
    .then(validateResponse)
    .then(() => undefined);
}

export async function getFavoriteMovies(): Promise<Movie[]> {
  return await fetch(`${URL}/favorites`, {
    credentials: "include",
  })
    .then(validateResponse)
    .then((response) => response.json())
    .then((data) => z.array(MovieSchema).parse(data))
}

export async function removeFavoriteMovie(movieId: string): Promise<void> {
  return await fetch(`${URL}/favorites/${movieId}`, {
    method: "DELETE",
    credentials: "include",
  })
    .then(validateResponse)
    .then(() => undefined);
}
