from fastapi import FastAPI, Query

app = FastAPI()

@app.get("/filter")
def limits(minimum: int = Query(0, ge=0, alias="min"),
           maximum: int = Query(100, le=100, alias="max")):
    return {"min": minimum, "max": maximum}
