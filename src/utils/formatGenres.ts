const genreTranslations: Record<string, string> = {
  "action": "Боевик",
  "adventure": "Приключения",
  "animation": "Анимация",
  "comedy": "Комедия",
  "crime": "Криминал",
  "documentary": "Документальный",
  "drama": "Драма",
  "family": "Семейный",
  "fantasy": "Фэнтези",
  "history": "Исторический",
  "horror": "Ужасы",
  "music": "Музыка",
  "mystery": "Мистика",
  "romance": "Романтика",
  "scifi": "Фантастика",
  "thriller": "Триллер",
  "war": "Военный",
  "western": "Вестерн",
  "tv-movie": "Телевизионный фильм",
  "news": "Новости",
};

export function formatGenres(genres: string[] | null | undefined): string {
  if (!genres || genres.length === 0) return "";

  return genres
    .map(genre => {
      const normalizedGenre = genre.toLowerCase().trim();
      return genreTranslations[normalizedGenre] || normalizedGenre;
    })
    .join(", ");
}

export default formatGenres;