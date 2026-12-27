from sqlalchemy import select

from models import Movie


def describe(movie, director):
    return (f"{movie.title} by {director}, released on {movie.release_date}, "
            f"duration: {movie.duration} min, genre: {movie.genre}, rating: {movie.rating}")


def get_all_movies(session):
    return [describe(m, m.director) for m in session.scalars(select(Movie).order_by(Movie.title))]


def get_movies_by_director(session, director_name):
    query = select(Movie).where(Movie.director == director_name).order_by(Movie.release_date)
    return [describe(m, m.director) for m in session.scalars(query)]


def get_top_rated_movies(session, n):
    query = select(Movie).order_by(Movie.rating.desc()).limit(n)
    return [describe(m, m.director) for m in session.scalars(query)]
