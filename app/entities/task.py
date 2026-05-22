from datetime import datetime
import uuid
from models.enum.task_status import TaskStatus
class Task:
    def __init__(self,title:str,description:str):
        self.id = str(uuid.uuid4())
        self.title = title
        self.description = description
        self.status = TaskStatus.TODO
        self.created_at = datetime.now()