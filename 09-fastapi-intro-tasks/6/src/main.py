import re
from fastapi import FastAPI, Header, HTTPException

app = FastAPI()

REGEX_API_KEY = r"^[A-Za-z0-9]{32}$"

@app.get("/validate-api-key")
def validate(x_api_key: str = Header()):
    if not re.fullmatch(REGEX_API_KEY, x_api_key):
        raise HTTPException(400, "Invalid API Key format")
    return {"message": "Access granted"}
