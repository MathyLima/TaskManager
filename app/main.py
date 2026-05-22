from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session

from schemas.task_schema import (
    TaskCreate,
    TaskUpdateStatus
)

from services.task_service import TaskService

from models.enum.task_status import TaskStatus

from fastapi.middleware.cors import CORSMiddleware

from database import Base, engine, SessionLocal

Base.metadata.create_all(bind=engine)

app = FastAPI()

service = TaskService()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# =========================
# DATABASE SESSION
# =========================

def get_db():
    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()


# =========================
# ROUTES
# =========================

@app.post("/tasks")
def create_task(
    task: TaskCreate,
    db: Session = Depends(get_db)
):
    return service.create(
        db,
        task.title,
        task.description
    )


@app.get("/tasks")
def get_tasks(
    db: Session = Depends(get_db)
):
    return service.get_all(db)


@app.get("/tasks/status/{status}")
def get_tasks_by_status(
    status: TaskStatus,
    db: Session = Depends(get_db)
):
    return service.list_tasks_by_status(
        db,
        status
    )


@app.put("/tasks/{task_id}")
def update_status(
    task_id: str,
    body: TaskUpdateStatus,
    db: Session = Depends(get_db)
):
    return service.update_status(
        db,
        task_id,
        body.status
    )


@app.delete("/tasks/{task_id}")
def delete_task(
    task_id: str,
    db: Session = Depends(get_db)
):
    service.delete(db, task_id)

    return {
        "message": "deleted"
    }