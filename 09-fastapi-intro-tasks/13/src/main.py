from fastapi import FastAPI

app = FastAPI()

# Временная база данных
product_list = []
product_id_counter = 1

from fastapi import HTTPException, Query
from pydantic import BaseModel, Field


class ProductSpecifications(BaseModel):
    size: str
    color: str
    material: str


class ProductCreate(BaseModel):
    name: str
    price: float = Field(gt=0)
    specifications: ProductSpecifications


class ProductResponse(BaseModel):
    id: int
    name: str
    price: float


class ProductDetailResponse(ProductResponse):
    specifications: ProductSpecifications


def find_product(product_id: int):
    for item in product_list:
        if item['id'] == product_id:
            return item
    raise HTTPException(404, 'Product not found')


@app.post("/products", status_code=201, response_model=ProductDetailResponse)
def add_product(product: ProductCreate):
    global product_id_counter
    item = {"id": product_id_counter, **product.model_dump()}
    product_list.append(item)
    product_id_counter += 1
    return item


@app.get("/products", response_model=list[ProductResponse])
def products(min_price: float = Query(0, ge=0)):
    return [p for p in product_list if p["price"] >= min_price]


class ProductUpdate(BaseModel):
    name: str | None = None
    price: float | None = Field(None, gt=0)
    specifications: ProductSpecifications | None = None


@app.patch("/products/{product_id}", response_model=ProductDetailResponse)
def update(product_id: int, changes: ProductUpdate):
    item = find_product(product_id)
    item.update(changes.model_dump(exclude_unset=True, exclude_none=True))
    return item
