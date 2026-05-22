from sqlalchemy import Column, String, DateTime
from datetime import datetime, timezone
import uuid

from database import Base

class TaskModel(Base):
    __tablename__ = "tasks"

    id = Column(
        String,
        primary_key=True,
        default=lambda: str(uuid.uuid4())
    )

    title = Column(String)

    description = Column(String)

    status = Column(String)

    created_at = Column(
        DateTime,
        default=lambda: datetime.now(timezone.utc)
    )