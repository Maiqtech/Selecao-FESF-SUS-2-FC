from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import Base, engine
from routers import tasks, auth

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="FESF-SUS Task API",
    description="API de gerenciamento de tarefas — processo seletivo FESF-SUS",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(tasks.router)


@app.get("/")
def root():
    return {"message": "FESF-SUS Task API", "docs": "/docs", "version": "1.0.0"}
