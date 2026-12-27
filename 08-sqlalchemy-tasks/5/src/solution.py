from sqlalchemy import select

from models import Director, Movie


def describe(movie, director):
    return (f"{movie.title} by {director}, released on {movie.release_date}, "
            f"duration: {movie.duration} min, genre: {movie.genre}, rating: {movie.rating}")


def get_movies_with_directors(session):
    query = select(Movie, Director.name).join(Director).order_by(Movie.title)
    return [describe(m, name) for m, name in session.execute(query)]
