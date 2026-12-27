from sqlalchemy import select
from sqlalchemy.orm import selectinload

from models import Movie


def describe(movie, director):
    return (f"{movie.title} by {director}, released on {movie.release_date}, "
            f"duration: {movie.duration} min, genre: {movie.genre}, rating: {movie.rating}")


async def get_all_movies(session):
    query = select(Movie).options(selectinload(Movie.director)).order_by(Movie.title)
    movies = await session.scalars(query)
    return [describe(m, m.director.name) for m in movies]
