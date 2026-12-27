from sqlalchemy import select
from sqlalchemy.orm import joinedload

from models import Movie


def get_movies_with_directors(session):
    query = select(Movie).options(joinedload(Movie.director)).order_by(Movie.title)
    return session.scalars(query).all()
