from entities.task import Task
from models.enum.task_status import TaskStatus
from sqlalchemy.orm import Session
from models.task_model import TaskModel

class TaskService:
    def __init__(self):
        self.tasks = []
    
    def create(
        self,
        db: Session,
        title: str,
        description: str
    ):
        task = TaskModel(
            title=title,
            description=description,
            status="todo"
        )

        db.add(task)
        db.commit()
        db.refresh(task)

        return task
    
    
    def get_all(self, db: Session):
        return db.query(TaskModel).all()

    def list_tasks_by_status(
        self,
        db: Session,
        status: TaskStatus
    ):
        return (
            db.query(TaskModel)
            .filter(TaskModel.status == status)
            .all()
        )

    def update_status(
        self,
        db: Session,
        task_id: str,
        status: TaskStatus
    ):
        task = (
            db.query(TaskModel)
            .filter(TaskModel.id == task_id)
            .first()
        )

        if not task:
            return None

        task.status = status

        db.commit()

        db.refresh(task)

        return task
    
        
    def delete(
        self,
        db: Session,
        task_id: str
    ):
        task = (
            db.query(TaskModel)
            .filter(TaskModel.id == task_id)
            .first()
        )

        if not task:
            return False

        db.delete(task)

        db.commit()

        return True