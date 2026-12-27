from fastapi import FastAPI, status
from pydantic import BaseModel, ConfigDict, Field


app = FastAPI()

# Временная база данных
product_list = []
product_id_counter = 1

class Product(BaseModel):
    name: str
    price: float = Field(gt=0)
    quantity: int = Field(ge=0)

@app.post("/product", status_code=201)
def add_product(product: Product):
    global product_id_counter
    item = {"id": product_id_counter, **product.model_dump()}
    product_list.append(item)
    product_id_counter += 1

    return {"message": "Product added successfully", "product": item}


@app.get("/products")
def products():
    return {"products": product_list}
