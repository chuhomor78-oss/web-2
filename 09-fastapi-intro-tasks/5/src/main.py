from fastapi import FastAPI, Path

app = FastAPI()

@app.get("/users/{user_id}")
def user(user_id: int = Path(gt=0)):
    return {"user_id": user_id}
