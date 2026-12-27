from fastapi import FastAPI, Cookie

app = FastAPI()

@app.get("/language")
def read_language(language: str | None = Cookie(None)):
    if language is None:
        return {"message": "Language not set"}
    return {"language": language}
