from models import Director


def delete_director(session, director_id):
    director = session.get(Director, director_id)
    if director:
        session.delete(director)
        session.commit()
        return True
    return False
