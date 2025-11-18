from pydantic import BaseModel
from typing import Optional

class HomeworkBase(BaseModel):
    title: str
    description: str
    subject: str
    dueDate: str
    date: str
    status: str
    points: Optional[str] = None

class HomeworkCreate(HomeworkBase):
    pass

class HomeworkResponse(HomeworkBase):
    id: int
    completion_count: int

    class Config:
        orm_mode = True

class HomeworkCountUpdate(BaseModel):
    # This dictates whether the count should be increased (+1) or decreased (-1).
    increment: bool
