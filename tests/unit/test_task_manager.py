from typing import Dict, List
from src.core.task_manager import TaskManager
from src.core.task import Task
from src.utils.validation import is_non_empty_string
import pytest

def test_task_manager_initialization():
    manager = TaskManager()
    assert manager._tasks == {}
    assert manager._next_id == 1

def test_generate_unique_id():
    manager = TaskManager()
    first_id = manager._generate_unique_id()
    second_id = manager._generate_unique_id()
    assert first_id == 1
    assert second_id == 2
    assert manager._next_id == 3

def test_add_task_valid_description():
    manager = TaskManager()
    task = manager.add_task("Buy groceries")
    assert isinstance(task, Task)
    assert task.id == 1
    assert task.description == "Buy groceries"
    assert task.is_complete is False
    assert manager._tasks[1] == task
    assert manager._next_id == 2

def test_add_task_empty_description():
    manager = TaskManager()
    with pytest.raises(ValueError, match="Task description cannot be empty"):
        manager.add_task("")
    assert manager._tasks == {}
    assert manager._next_id == 1

def test_add_task_whitespace_description():
    manager = TaskManager()
    with pytest.raises(ValueError, match="Task description cannot be empty"):
        manager.add_task("   ")
    assert manager._tasks == {}
    assert manager._next_id == 1

def test_get_all_tasks_empty():
    manager = TaskManager()
    tasks = manager.get_all_tasks()
    assert tasks == []

def test_get_all_tasks_with_items():
    manager = TaskManager()
    task1 = manager.add_task("Task 1")
    task2 = manager.add_task("Task 2")
    tasks = manager.get_all_tasks()
    assert len(tasks) == 2
    assert task1 in tasks
    assert task2 in tasks
    # The order of tasks when retrieved from a dictionary might not be guaranteed,
    # but for small N and insertion order, it's often preserved.
    # For robust testing, we might check for presence, not order.
    assert tasks[0].id == 1 
    assert tasks[1].id == 2

def test_update_task_description_valid():
    manager = TaskManager()
    task = manager.add_task("Old description")
    updated = manager.update_task_description(task.id, "New description")
    assert updated is True
    assert manager._tasks[task.id].description == "New description"

def test_update_task_description_invalid_id():
    manager = TaskManager()
    manager.add_task("Task 1")
    updated = manager.update_task_description(99, "New description") # Non-existent ID
    assert updated is False
    assert manager._tasks[1].description == "Task 1" # Original description unchanged

def test_update_task_description_empty_new_description():
    manager = TaskManager()
    task = manager.add_task("Task 1")
    with pytest.raises(ValueError, match="Task description cannot be empty"):
        manager.update_task_description(task.id, "")
    assert manager._tasks[task.id].description == "Task 1" # Original description unchanged

def test_update_task_description_whitespace_new_description():
    manager = TaskManager()
    task = manager.add_task("Task 1")
    with pytest.raises(ValueError, match="Task description cannot be empty"):
        manager.update_task_description(task.id, "   ")
    assert manager._tasks[task.id].description == "Task 1" # Original description unchanged

def test_delete_task_valid():
    manager = TaskManager()
    task1 = manager.add_task("Task 1")
    task2 = manager.add_task("Task 2")
    deleted = manager.delete_task(task1.id)
    assert deleted is True
    assert len(manager._tasks) == 1
    assert task1.id not in manager._tasks
    assert manager._tasks[task2.id].description == "Task 2"

def test_delete_task_invalid_id():
    manager = TaskManager()
    manager.add_task("Task 1")
    deleted = manager.delete_task(99) # Non-existent ID
    assert deleted is False
    assert len(manager._tasks) == 1

def test_delete_task_last_task():
    manager = TaskManager()
    task1 = manager.add_task("Only Task")
    deleted = manager.delete_task(task1.id)
    assert deleted is True
    assert len(manager._tasks) == 0
    assert manager._next_id == 2 # ID generation should continue
