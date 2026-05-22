from pydantic import BaseModel
from models.enum.task_status import TaskStatus

class TaskCreate(BaseModel):
    title:str
    description:str

class TaskUpdateStatus(BaseModel):
    status:TaskStatus

class TaskListFiltered(BaseModel):
    status: TaskStatus