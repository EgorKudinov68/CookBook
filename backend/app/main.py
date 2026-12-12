from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import check_database_connection
from app.database import Base, engine
from app import models

app = FastAPI(
    title="CookBook API",
    description="API для приложения кулинарных рецептов",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def startup_event():
    if check_database_connection():
        print("Успешное подключение к MySQL!")

        Base.metadata.create_all(bind=engine)
        print("Таблицы базы данных успешно созданы")
    else:
        print("Не удалось подключиться к MySQL")

@app.get("/")
def home():
    return {
        "message": "Добро пожаловать в CookBook API!"
    }


@app.get("/api/health")
def health_check():
    return {
        "status": "ok",
        "message": "Сервер CookBook работает!"
    }
