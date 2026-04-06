from dataclasses import dataclass

@dataclass
class Task:
    id: int
    description: str
    is_complete: bool = False
