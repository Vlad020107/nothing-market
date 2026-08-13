from decimal import Decimal

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr

from shop.models import Product, Order, OrderItem


app = FastAPI(
    title="Nothing Market API",
    description="API учебного магазина, продающего ничего",
    version="1.0.0",
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:5500",
        "http://localhost:5500",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class OrderItemInput(BaseModel):
    product_id: int
    quantity: int = 1


class OrderInput(BaseModel):
    customer_name: str
    email: EmailStr
    items: list[OrderItemInput]


@app.get("/health")
def health_check():
    return {"status": "ok"}


@app.get("/products")
def get_products():
    products = (
        Product.objects
        .filter(is_available=True)
        .order_by("id")
    )

    return [
        {
            "id": product.id,
            "name": product.name,
            "description": product.description,
            "price": float(product.price),
            "category": product.category,
        }
        for product in products
    ]


@app.post("/orders")
def create_order(order_data: OrderInput):
    if not order_data.items:
        raise HTTPException(
            status_code=400,
            detail="В заказе должен быть хотя бы один товар.",
        )

    order = Order.objects.create(
        customer_name=order_data.customer_name,
        email=order_data.email,
    )

    total = Decimal("0.00")

    for item in order_data.items:
        if item.quantity < 1:
            raise HTTPException(
                status_code=400,
                detail="Количество товара должно быть не меньше 1.",
            )

        try:
            product = Product.objects.get(
                id=item.product_id,
                is_available=True,
            )
        except Product.DoesNotExist:
            raise HTTPException(
                status_code=404,
                detail=f"Товар с id={item.product_id} не найден.",
            )

        OrderItem.objects.create(
            order=order,
            product=product,
            quantity=item.quantity,
            price=product.price,
        )

        total += product.price * item.quantity