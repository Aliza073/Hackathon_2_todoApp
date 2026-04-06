from src.core.task import Task

def test_task_creation():
    task = Task(id=1, description="Test Task")
    assert task.id == 1
    assert task.description == "Test Task"
    assert task.is_complete is False

def test_task_completion():
    task = Task(id=2, description="Another Task", is_complete=True)
    assert task.is_complete is True
