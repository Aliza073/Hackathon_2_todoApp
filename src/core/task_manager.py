from typing import Dict, List
from src.core.task import Task
from src.utils.validation import is_non_empty_string

class TaskManager:
    def __init__(self):
        self._tasks: Dict[int, Task] = {}
        self._next_id = 1

    def _generate_unique_id(self) -> int:
        current_id = self._next_id
        self. _next_id += 1
        return current_id

    def add_task(self, description: str) -> Task:
        if not is_non_empty_string(description):
            raise ValueError("Task description cannot be empty")

        task_id = self._generate_unique_id()
        task = Task(id=task_id, description=description)
        self._tasks[task_id] = task
        return task

    def get_all_tasks(self) -> List[Task]:
        return list(self._tasks.values())

    def update_task_description(self, task_id: int, new_description: str) -> bool:
        if task_id not in self._tasks:
            return False
        if not is_non_empty_string(new_description):
            raise ValueError("Task description cannot be empty")
        self._tasks[task_id].description = new_description
        return True

    def delete_task(self, task_id: int) -> bool:
        if task_id not in self._tasks:
            return False
        del self._tasks[task_id]
        return True

    def toggle_task_completion(self, task_id: int) -> bool:
        if task_id not in self._tasks:
            return False
        self._tasks[task_id].is_complete = not self._tasks[task_id].is_complete
        return True
